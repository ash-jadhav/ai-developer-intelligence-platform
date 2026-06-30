import React from "react";
import { RepoInfo } from "../../utils/types";

interface OverviewTabProps {
  repoInfo: RepoInfo | null;
}

const PlaceholderCard: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4">
    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
      {title}
    </h3>
    {children}
  </div>
);

export const OverviewTab: React.FC<OverviewTabProps> = ({ repoInfo }) => {
  if (!repoInfo?.isRepo) {
    return (
      <div className="p-4 flex flex-col items-center justify-center h-full text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-3">
          <svg
            className="w-6 h-6 text-slate-600"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" />
          </svg>
        </div>
        <p className="text-sm text-slate-400 font-medium">No repository detected</p>
        <p className="text-xs text-slate-600 mt-1">
          Open a GitHub repository to see its overview.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <PlaceholderCard title="Repository">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-900/40 border border-brand-700/30 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-brand-400"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {repoInfo.owner}/{repoInfo.name}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">GitHub Repository</p>
          </div>
        </div>
      </PlaceholderCard>

      <PlaceholderCard title="Stats">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Stars", value: "—" },
            { label: "Forks", value: "—" },
            { label: "Issues", value: "—" },
            { label: "Language", value: "—" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/[0.03] rounded-lg px-3 py-2.5 text-center"
            >
              <p className="text-lg font-bold text-white">{stat.value}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-slate-600 mt-3 text-center">
          Run analysis to populate stats
        </p>
      </PlaceholderCard>

      <PlaceholderCard title="Description">
        <div className="h-10 bg-white/[0.03] rounded-lg animate-pulse" />
        <p className="text-[11px] text-slate-600 mt-2">
          Analysis required to show description.
        </p>
      </PlaceholderCard>
    </div>
  );
};
