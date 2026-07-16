import type { ReactNode } from "react";

export interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}