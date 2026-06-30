import React, { useState, useEffect } from "react";
import { apiService } from "../../services/api";

export const SettingsTab: React.FC = () => {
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
    <div className="p-4 flex flex-col gap-4">
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Settings
        </h2>

        <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Server URL
            </label>
            <input
              type="text"
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              className="w-full bg-white/[0.06] border border-white/[0.10] rounded-lg px-3 py-2 text-sm text-white
                placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40
                transition-all font-mono"
              placeholder="http://localhost:3000"
            />
            <p className="text-[11px] text-slate-600 mt-1.5">
              The URL of your local backend server.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 py-2 px-3 bg-brand-600 hover:bg-brand-500 text-white text-xs font-medium
                rounded-lg transition-colors"
            >
              {saved ? "Saved!" : "Save Settings"}
            </button>
            <button
              onClick={handleTest}
              disabled={testing}
              className="flex-1 py-2 px-3 bg-white/[0.06] hover:bg-white/[0.10] text-slate-300 text-xs font-medium
                rounded-lg transition-colors border border-white/[0.08] disabled:opacity-50"
            >
              {testing ? "Testing..." : "Test Connection"}
            </button>
          </div>

          {testResult !== "idle" && (
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                testResult === "success"
                  ? "bg-green-900/30 text-green-400 border border-green-700/30"
                  : "bg-red-900/30 text-red-400 border border-red-700/30"
              }`}
            >
              <span>{testResult === "success" ? "✓" : "✗"}</span>
              <span>
                {testResult === "success"
                  ? "Server is reachable"
                  : "Cannot connect to server"}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          About
        </h3>
        <div className="flex flex-col gap-1.5">
          {[
            { label: "Version", value: "1.0.0" },
            { label: "Manifest", value: "V3" },
            { label: "Engine", value: "Chromium" },
          ].map((row) => (
            <div key={row.label} className="flex justify-between text-xs">
              <span className="text-slate-500">{row.label}</span>
              <span className="text-slate-300 font-mono">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
