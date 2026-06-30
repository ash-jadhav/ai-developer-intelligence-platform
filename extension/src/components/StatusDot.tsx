import React from "react";

interface StatusDotProps {
  status: "checking" | "online" | "offline";
}

const statusConfig = {
  checking: { color: "bg-yellow-400", label: "Checking..." },
  online: { color: "bg-green-400", label: "Server Online" },
  offline: { color: "bg-red-400", label: "Server Offline" },
};

export const StatusDot: React.FC<StatusDotProps> = ({ status }) => {
  const config = statusConfig[status];
  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-block w-2 h-2 rounded-full ${config.color} ${
          status === "checking" ? "animate-pulse" : ""
        }`}
      />
      <span className="text-xs text-gray-400">{config.label}</span>
    </div>
  );
};
