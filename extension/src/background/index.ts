import { Message, MessageType } from "../utils/types";

console.log("[AI Dev Intelligence] Background service worker started.");

chrome.runtime.onInstalled.addListener((details) => {
  console.log("[Background] Extension installed:", details.reason);
  chrome.storage.local.set({ serverUrl: "http://localhost:3000" });
});

chrome.runtime.onMessage.addListener(
  (message: Message, sender, sendResponse) => {
    console.log("[Background] Message received:", message, "from:", sender.tab?.url);

    switch (message.type) {
      case MessageType.OPEN_SIDE_PANEL:
        handleOpenSidePanel(sender, sendResponse);
        break;

      case MessageType.LOG_EVENT:
        console.log("[Background] Event logged:", message.payload);
        sendResponse({ success: true });
        break;

      case MessageType.GET_CURRENT_TAB:
        handleGetCurrentTab(sendResponse);
        break;
      
      case MessageType.REPOSITORY_DETECTED:
      handleRepositoryDetected(message.payload, sendResponse);
      break;

      default:
        console.warn("[Background] Unknown message type:", message.type);
        sendResponse({ success: false, error: "Unknown message type" });
    }

    return true;
  }
);

function handleOpenSidePanel(
  sender: chrome.runtime.MessageSender,
  sendResponse: (response: unknown) => void
): void {
  const tabId = sender.tab?.id;
  if (tabId !== undefined) {
    openSidePanel(tabId, sendResponse);
    return;
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTabId = tabs[0]?.id;
    if (activeTabId === undefined) {
      sendResponse({ success: false, error: "No active tab ID found" });
      return;
    }

    openSidePanel(activeTabId, sendResponse);
  });
}

function openSidePanel(
  tabId: number,
  sendResponse: (response: unknown) => void
): void {
  chrome.sidePanel
    .open({ tabId })
    .then(() => {
      console.log("[Background] Side panel opened for tab:", tabId);
      sendResponse({ success: true });
    })
    .catch((error: Error) => {
      console.error("[Background] Failed to open side panel:", error);
      sendResponse({ success: false, error: error.message });
    });
}

function handleGetCurrentTab(
  sendResponse: (response: unknown) => void
): void {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (tab) {
      sendResponse({ success: true, tab: { id: tab.id, url: tab.url, title: tab.title } });
    } else {
      sendResponse({ success: false, error: "No active tab found" });
    }
  });
}
function handleRepositoryDetected(
  payload: unknown,
  sendResponse: (response: unknown) => void
): void {
  console.log("[Background] Repository detected:", payload);

  chrome.storage.local.set({ currentRepository: payload }, () => {
    if (chrome.runtime.lastError) {
      sendResponse({
        success: false,
        error: chrome.runtime.lastError.message,
      });
      return;
    }

    console.log("[Background] Repository stored:", payload);
    sendResponse({ success: true });
  });
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url?.includes("github.com")) {
    console.log("[Background] GitHub tab updated:", tab.url);
    chrome.storage.local.set({ lastGitHubUrl: tab.url });
  }
});

export {};
