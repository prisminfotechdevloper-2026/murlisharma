import React from "react";

interface PageShellProps {
  children: React.ReactNode;
  overlayNavbar?: boolean;
}

export default function PageShell({ children }: PageShellProps) {
  return <>{children}</>;
}
