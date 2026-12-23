import type { ReactNode } from "react";

export function SectionHeading({ children, as: Tag = "h2" }: {
  children: ReactNode;
  as?: "h1" | "h2";
}) {
  return <Tag className="text-center text-brand [overflow-wrap:anywhere]">{Tag === "h2" ? <span className="heading-inner">{children}</span> : children}</Tag>;
}
