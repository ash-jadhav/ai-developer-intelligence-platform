import React, { useState } from "react";
import { Logo } from "../components/Logo";
import { StatusDot } from "../components/StatusDot";
import { useServerStatus } from "../hooks/useServerStatus";
import { useCurrentTab } from "../hooks/useCurrentTab";
import { Message, MessageType } from "../utils/types";
import { isGitHubRepoPage, parseGitHubUrl } from "../utils/github";

export const PopupApp: React.FC = () => {
  const { status, check } = useServerStatus();
  const { tab, loading } = useCurrentTab();
  const [openingPanel, setOpeningPanel] = useState(false);

  const currentUrl = tab?.url ?? "";
  const isRepo = isGitHubRepoPage(currentUrl);
  const repoInfo = isRepo ? parseGitHubUrl(currentUrl) : null;

  const handleOpenSidePanel = () => {
    setOpeningPanel(true);
    const message: Message = { type: MessageType.OPEN_SIDE_PANEL };
    chrome.runtime.sendMessage(message, (response) => {
      setOpeningPanel(false);
      if (response?.success) {
        window.close();
        return;
      }

      console.error("[Popup] Failed to open side panel:", response?.error);
    });
  };

  const handleAnalyze = () => {
    const logMessage: Message = {
      type: MessageType.LOG_EVENT,
      payload: { action: "analyze_requested", url: currentUrl },
    };
    chrome.runtime.sendMessage(logMessage);
    handleOpenSidePanel();
  };

  return (
    <div className="w-[360px] min-h-[480px] bg-[#0f1117] text-slate-100 flex flex-col">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <Logo size="md" />
            <div>
              <h1 className="text-sm font-semibold text-white leading-tight">
                AI Dev Intelligence
              </h1>
              <p className="text-[10px] text-slate-500 leading-tight mt-0.5">
                Repository Analysis Tool
              </p>
            </div>
          </div>
          <button
            onClick={check}
            title="Refresh server status"
            className="p-1.5 rounded-md hover:bg-white/[0.05] transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
        <div className="mt-3">
          <StatusDot status={status} />
        </div>
      </div>

      {/* Current Page */}
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-2">
          Current Page
        </p>
        {loading ? (
          <div className="h-8 bg-white/[0.04] rounded-lg animate-pulse" />
        ) : (
          <div className="bg-white/[0.04] rounded-lg px-3 py-2.5">
            {isRepo && repoInfo ? (
              <div className="flex items-center gap-2">
                <svg
                  className="w-3.5 h-3.5 text-brand-400 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
                </svg>
                <span className="text-sm text-white font-medium truncate">
                  {repoInfo.owner}/{repoInfo.name}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <svg
                  className="w-3.5 h-3.5 text-slate-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.828 14.828a4 4 0 015.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                <span className="text-xs text-slate-500 truncate max-w-[260px]">
                  {currentUrl || "No active tab"}
                </span>
              </div>
            )}
          </div>
        )}

        {!isRepo && !loading && (
          <p className="mt-2 text-[11px] text-slate-600">
            Navigate to a GitHub repository to analyze it.
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="px-5 py-4 flex flex-col gap-3 flex-1">
        <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">
          Actions
        </p>

        <button
            onClick={handleAnalyze}
            disabled={!isRepo}
          className="w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200
            bg-brand-600 hover:bg-brand-500 text-white
            disabled:opacity-40 disabled:cursor-not-allowed
            flex items-center justify-center gap-2 shadow-lg shadow-brand-900/40"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          Analyze Repository
        </button>

        <button
          onClick={handleOpenSidePanel}
          disabled={openingPanel}
          className="w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200
            bg-white/[0.06] hover:bg-white/[0.10] text-slate-300
            disabled:opacity-40 disabled:cursor-not-allowed border border-white/[0.08]
            flex items-center justify-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
          {openingPanel ? "Opening..." : "Open Side Panel"}
        </button>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/[0.06]">
        <p className="text-[10px] text-slate-600 text-center">
          AI Developer Intelligence v1.0.0
        </p>
      </div>
    </div>
  );
};
