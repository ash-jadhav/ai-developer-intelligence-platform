import React from "react";
import { RepoInfo } from "../../utils/types";

interface ArchitectureTabProps {
  repoInfo: RepoInfo | null;
}

export const ArchitectureTab: React.FC<ArchitectureTabProps> = ({ repoInfo }) => {
  if (!repoInfo?.isRepo) {
    return (
      <div className="p-4 flex flex-col items-center justify-center h-full text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-3">
          <svg
            className="w-6 h-6 text-slate-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 01-1.125-1.125v-3.75zM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-8.25zM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-2.25z"
            />
          </svg>
        </div>
        <p className="text-sm text-slate-400 font-medium">No repository detected</p>
        <p className="text-xs text-slate-600 mt-1">
          Open a GitHub repository to view its architecture.
        </p>
      </div>
    );
  }

  const layers = [
    {
      label: "Frontend",
      color: "bg-purple-900/30 border-purple-700/30 text-purple-300",
      items: ["React", "TypeScript", "Vite"],
    },
    {
      label: "Backend",
      color: "bg-blue-900/30 border-blue-700/30 text-blue-300",
      items: ["Node.js", "Express", "REST API"],
    },
    {
      label: "Database",
      color: "bg-green-900/30 border-green-700/30 text-green-300",
      items: ["MongoDB", "Mongoose"],
    },
  ];

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Architecture
        </h2>
        <span className="text-[10px] text-slate-600">Inferred structure</span>
      </div>

      <div className="flex flex-col gap-3">
        {layers.map((layer, idx) => (
          <React.Fragment key={layer.label}>
            <div className={`rounded-xl border p-4 ${layer.color}`}>
              <p className="text-xs font-semibold mb-2 opacity-70 uppercase tracking-widest">
                {layer.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {idx < layers.length - 1 && (
              <div className="flex justify-center">
                <svg
                  className="w-4 h-4 text-slate-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <p className="text-[11px] text-slate-600 text-center mt-4">
        Architecture diagram will be generated after analysis.
      </p>
    </div>
  );
};
