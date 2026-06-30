import React from "react";
import { RepoInfo } from "../../utils/types";

interface FilesTabProps {
  repoInfo: RepoInfo | null;
}

export const FilesTab: React.FC<FilesTabProps> = ({ repoInfo }) => {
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
              d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776"
            />
          </svg>
        </div>
        <p className="text-sm text-slate-400 font-medium">No repository detected</p>
        <p className="text-xs text-slate-600 mt-1">
          Open a GitHub repository to browse files.
        </p>
      </div>
    );
  }

  const mockFiles = [
    { name: "src/", type: "dir", depth: 0 },
    { name: "components/", type: "dir", depth: 1 },
    { name: "hooks/", type: "dir", depth: 1 },
    { name: "utils/", type: "dir", depth: 1 },
    { name: "package.json", type: "file", depth: 0 },
    { name: "README.md", type: "file", depth: 0 },
    { name: "tsconfig.json", type: "file", depth: 0 },
  ];

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          File Tree
        </h2>
        <span className="text-[10px] text-slate-600">Placeholder data</span>
      </div>

      <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl overflow-hidden">
        {mockFiles.map((file, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 px-4 py-2.5 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-colors"
            style={{ paddingLeft: `${16 + file.depth * 16}px` }}
          >
            {file.type === "dir" ? (
              <svg
                className="w-3.5 h-3.5 text-yellow-500/70 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z"
                  clipRule="evenodd"
                />
                <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z" />
              </svg>
            ) : (
              <svg
                className="w-3.5 h-3.5 text-slate-500 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
            )}
            <span className="text-xs text-slate-300 font-mono">{file.name}</span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-600 text-center mt-4">
        Run analysis to load actual file structure.
      </p>
    </div>
  );
};
