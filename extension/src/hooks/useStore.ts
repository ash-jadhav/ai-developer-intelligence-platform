import { create } from "zustand";
import type { RepoInfo } from "../utils/types";

interface AppState {
  currentUrl: string;
  currentRepo: RepoInfo | null;
  serverStatus: "idle" | "checking" | "online" | "offline";
  activeTab: string;

  setCurrentUrl: (url: string) => void;
  setCurrentRepo: (repo: RepoInfo | null) => void;
  setServerStatus: (status: AppState["serverStatus"]) => void;
  setActiveTab: (tab: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUrl: "",
  currentRepo: null,
  serverStatus: "idle",
  activeTab: "overview",

  setCurrentUrl: (url) => set({ currentUrl: url }),
  setCurrentRepo: (repo) => set({ currentRepo: repo }),
  setServerStatus: (status) => set({ serverStatus: status }),
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
