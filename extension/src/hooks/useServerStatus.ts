import { useState, useEffect, useCallback } from "react";
import { apiService } from "../services/api";

type ServerStatus = "checking" | "online" | "offline";

interface UseServerStatusResult {
  status: ServerStatus;
  check: () => void;
}

export function useServerStatus(): UseServerStatusResult {
  const [status, setStatus] = useState<ServerStatus>("checking");

  const check = useCallback(async () => {
    setStatus("checking");
    try {
      await apiService.getHealth();
      setStatus("online");
    } catch {
      setStatus("offline");
    }
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  return { status, check };
}
