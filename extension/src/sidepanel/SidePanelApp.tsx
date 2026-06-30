import React, { useState, useEffect } from "react";
import { Logo } from "../components/Logo";
import { StatusDot } from "../components/StatusDot";
import { useServerStatus } from "../hooks/useServerStatus";
import { RepoInfo } from "../utils/types";
import { parseGitHubUrl } from "../utils/github";
import { OverviewTab } from "./tabs/OverviewTab";
import { FilesTab } from "./tabs/FilesTab";
import { ArchitectureTab } from "./tabs/ArchitectureTab";
import { SettingsTab } from "./tabs/SettingsTab";

type Tab = "overview" | "files" | "architecture" | "settings";

const tabs: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "files", label: "Files" },
  { id: "architecture", label: "Architecture" },
  { id: "settings", label: "Settings" },
];

export const SidePanelApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [repoInfo, setRepoInfo] = useState<RepoInfo | null>(null);
  const { status } = useServerStatus();

  useEffect(() => {
    chrome.storage.local.get(["currentRepository"], (result) => {
      const storedRepository = result.currentRepository as RepoInfo | undefined;

      if (storedRepository?.isRepo) {
        setRepoInfo(storedRepository);
        return;
      }

      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const activeUrl = tabs[0]?.url;
        if (!activeUrl) return;

        const activeRepo = parseGitHubUrl(activeUrl);
        if (activeRepo.isRepo) {
          setRepoInfo(activeRepo);
        }
      });
    });

    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName !== "local") return;

      const newRepository = changes.currentRepository?.newValue as
        | RepoInfo
        | undefined;

      if (newRepository?.isRepo) {
        setRepoInfo(newRepository);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#0f1117] text-slate-100">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-white/[0.06] shrink-0">
        <div className="flex items-center gap-2.5 mb-2">
          <Logo size="sm" />
          <span className="text-sm font-semibold text-white">
            AI Dev Intelligence
          </span>
          <div className="ml-auto">
            <StatusDot status={status} />
          </div>
        </div>

        {/* Repository Info */}
        <div className="bg-white/[0.04] rounded-lg px-3 py-2 mt-2">
          {repoInfo?.isRepo ? (
            <div className="flex items-center gap-2">
              <svg
                className="w-3.5 h-3.5 text-brand-400 shrink-0"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" />
              </svg>

              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">
                  {repoInfo.owner}/{repoInfo.name}
                </p>
                <p className="text-[10px] text-slate-500 truncate">
                  {repoInfo.url}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              No repository selected. Navigate to a GitHub repo.
            </p>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.06] shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 text-xs font-medium transition-all duration-150 relative ${
              activeTab === tab.id
                ? "text-brand-400"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-500 rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content flex-1">
        {activeTab === "overview" && <OverviewTab repoInfo={repoInfo} />}
        {activeTab === "files" && <FilesTab repoInfo={repoInfo} />}
        {activeTab === "architecture" && (
          <ArchitectureTab repoInfo={repoInfo} />
        )}
        {activeTab === "settings" && <SettingsTab />}
      </div>
    </div>
  );
};
