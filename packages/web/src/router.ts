import type { ComputedRef, InjectionKey } from "vue";
import { inject } from "vue";

export interface InkRouter {
  currentPath: ComputedRef<string>;
  currentName: ComputedRef<string | null>;
}

export const INK_ROUTER_KEY: InjectionKey<InkRouter> = Symbol("INK_ROUTER");

export function useOptionalRouter(): InkRouter | null {
  return inject(INK_ROUTER_KEY, null);
}
