export enum MessageType {
  OPEN_SIDE_PANEL = "OPEN_SIDE_PANEL",
  LOG_EVENT = "LOG_EVENT",
  GET_CURRENT_TAB = "GET_CURRENT_TAB",
  ANALYZE_REPO = "ANALYZE_REPO",
   REPOSITORY_DETECTED = "REPOSITORY_DETECTED",
}

export interface Message {
  type: MessageType;
  payload?: unknown;
}

export interface TabInfo {
  id: number | undefined;
  url: string | undefined;
  title: string | undefined;
}

export interface RepoInfo {
  owner: string;
  name: string;
  url: string;
  isRepo: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface HealthResponse {
  status: string;
}

export interface ServerResponse {
  message: string;
}
