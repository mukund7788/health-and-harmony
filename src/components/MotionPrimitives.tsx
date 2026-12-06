import React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

export function SmoothReveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
