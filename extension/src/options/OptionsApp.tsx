import React, { useState, useEffect } from "react";
import { Logo } from "../components/Logo";
import { apiService } from "../services/api";

export const OptionsApp: React.FC = () => {
  const [serverUrl, setServerUrl] = useState("http://localhost:3000");
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"idle" | "success" | "fail">("idle");

  useEffect(() => {
    chrome.storage.local.get(["serverUrl"], (result) => {
      if (result.serverUrl) setServerUrl(result.serverUrl);
    });
  }, []);

  const handleSave = () => {
    chrome.storage.local.set({ serverUrl }, () => {
      apiService.resetClient();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult("idle");
    try {
      await apiService.resetClient();
      await apiService.getHealth();
      setTestResult("success");
    } catch {
      setTestResult("fail");
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-slate-100">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Logo size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-white">AI Developer Intelligence</h1>
            <p className="text-slate-400 text-sm mt-1">Extension Settings</p>
          </div>
        </div>

        <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 mb-6">
          <h2 className="text-base font-semibold text-white mb-5">Server Configuration</h2>

          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Backend Server URL
              </label>
              <input
                type="text"
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                className="w-full bg-white/[0.06] border border-white/[0.10] rounded-xl px-4 py-3 text-sm text-white
                  placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40
                  transition-all font-mono"
                placeholder="http://localhost:3000"
              />
              <p className="text-xs text-slate-500 mt-2">
                The URL of the local Express backend. Default is http://localhost:3000.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleSave}
                className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium
                  rounded-xl transition-colors shadow-lg shadow-brand-900/40"
              >
                {saved ? "Saved!" : "Save Settings"}
              </button>
              <button
                onClick={handleTest}
                disabled={testing}
                className="px-6 py-2.5 bg-white/[0.06] hover:bg-white/[0.10] text-slate-300 text-sm font-medium
                  rounded-xl transition-colors border border-white/[0.08] disabled:opacity-50"
              >
                {testing ? "Testing..." : "Test Connection"}
              </button>
            </div>

            {testResult !== "idle" && (
              <div
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium ${
                  testResult === "success"
                    ? "bg-green-900/30 text-green-400 border border-green-700/30"
                    : "bg-red-900/30 text-red-400 border border-red-700/30"
                }`}
              >
                <span>{testResult === "success" ? "✓" : "✗"}</span>
                <span>
                  {testResult === "success"
                    ? "Server connection successful"
                    : "Failed to connect to server. Is it running?"}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6">
          <h2 className="text-base font-semibold text-white mb-4">About</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Extension Version", value: "1.0.0" },
              { label: "Manifest Version", value: "V3" },
              { label: "Framework", value: "React 18 + TypeScript" },
              { label: "Build Tool", value: "Vite 5" },
            ].map((row) => (
              <div
                key={row.label}
                className="bg-white/[0.03] rounded-xl px-4 py-3"
              >
                <p className="text-xs text-slate-500 mb-1">{row.label}</p>
                <p className="text-sm font-medium text-white font-mono">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
