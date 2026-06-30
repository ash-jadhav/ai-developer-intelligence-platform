import { detectCurrentRepository } from "./repositoryDetector";

const BUTTON_ID = "ai-dev-intelligence-btn";
const OPEN_SIDE_PANEL = "OPEN_SIDE_PANEL";
const LOG_EVENT = "LOG_EVENT";
const REPOSITORY_DETECTED = "REPOSITORY_DETECTED";

function createAnalyzeButton(): HTMLElement {
  const existingBtn = document.getElementById(BUTTON_ID);
  if (existingBtn) return existingBtn;

  const button = document.createElement("button");
  button.id = BUTTON_ID;
  button.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0">
      <path d="M12 26 L20 14 L28 26" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M15 22 L25 22" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <circle cx="20" cy="14" r="2" fill="white"/>
    </svg>
    <span>Analyze Repo</span>
  `;

  button.setAttribute("title", "Analyze this repository with AI Dev Intelligence");

  button.addEventListener("click", () => {
    const message = { type: OPEN_SIDE_PANEL };
    chrome.runtime.sendMessage(message, (response) => {
      if (response?.success) {
        console.log("[Content] Side panel opened.");
      } else {
        console.error("[Content] Failed to open side panel:", response?.error);
      }
    });
  });

  return button;
}
function notifyRepositoryDetected(repoInfo: {
  owner: string;
  name: string;
  url: string;
  isRepo: boolean;
}): void {
  const message = {
    type: REPOSITORY_DETECTED,
    payload: repoInfo,
  };

  chrome.runtime.sendMessage(message, (response) => {
    if (response?.success) {
      console.log("[Content] Repository sent to background:", repoInfo);
    } else {
      console.error("[Content] Failed to send repository:", response?.error);
    }
  });
}

function injectButton(): void {
  const repoInfo = detectCurrentRepository();

  if (!repoInfo.isRepo) {
    removeButton();
    return;
  }

  notifyRepositoryDetected(repoInfo);

  const existing = document.getElementById(BUTTON_ID);
  if (existing) return;

  console.log(
    `[AI Dev Intelligence] GitHub repo detected: ${repoInfo.owner}/${repoInfo.name}`
  );

  const button = createAnalyzeButton();
  document.body.appendChild(button);

  logEvent("repo_detected", {
  owner: repoInfo.owner,
  name: repoInfo.name,
  url: repoInfo.url,
});

}



function removeButton(): void {
  const btn = document.getElementById(BUTTON_ID);
  if (btn) btn.remove();
}

function logEvent(action: string, payload: Record<string, string>): void {
  const message = {
    type: LOG_EVENT,
    payload: { action, ...payload },
  };
  chrome.runtime.sendMessage(message);
}

let lastUrl = window.location.href;

const observer = new MutationObserver(() => {
  const currentUrl = window.location.href;
  if (currentUrl !== lastUrl) {
    lastUrl = currentUrl;
    setTimeout(injectButton, 500);
  }
});

observer.observe(document.body, { childList: true, subtree: true });

injectButton();
