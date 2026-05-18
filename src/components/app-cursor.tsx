"use client";

import { Cursor } from "animal-island-ui";
import { ReactNode } from "react";

export function AppCursor({ children }: { children: ReactNode }) {
  return <Cursor>{children}</Cursor>;
}
