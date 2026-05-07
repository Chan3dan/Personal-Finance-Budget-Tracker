import React from "react";
import { FiCheckCircle, FiInfo, FiXCircle } from "react-icons/fi";

export default function Toast({ toast }) {
  if (!toast) {
    return null;
  }

  const Icon = toast.type === "error" ? FiXCircle : toast.type === "info" ? FiInfo : FiCheckCircle;

  return (
    <div className={`toast ${toast.type}`}>
      <Icon />
      <span>{toast.message}</span>
    </div>
  );
}
