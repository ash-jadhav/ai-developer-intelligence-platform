import { useState, useEffect } from "react";
import { TabInfo, Message, MessageType } from "../utils/types";

interface UseCurrentTabResult {
  tab: TabInfo | null;
  loading: boolean;
}

export function useCurrentTab(): UseCurrentTabResult {
  const [tab, setTab] = useState<TabInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const message: Message = { type: MessageType.GET_CURRENT_TAB };
    chrome.runtime.sendMessage(message, (response) => {
      if (response?.success) {
        setTab(response.tab);
      }
      setLoading(false);
    });
  }, []);

  return { tab, loading };
}
