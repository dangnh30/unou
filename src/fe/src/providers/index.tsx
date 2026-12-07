import type { ReactNode } from "react";

import { QueryProvider } from "./query-provider";

/** Composes every global provider. Add new ones here (theme, auth, i18n...). */
export function AppProviders({ children }: { children: ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
