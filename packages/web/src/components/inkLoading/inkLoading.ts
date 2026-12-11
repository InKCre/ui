import { makeStringProp } from "../../utils/vue-props";

type LoadingSize = "xs" | "sm" | "md";
type LoadingDensity = "sm" | "md";

export const inkLoadingProps = {
  variant: makeStringProp<"blocks" | "spinner">("blocks"),
  label: makeStringProp(""),
  size: makeStringProp<LoadingSize>("md"),
  density: makeStringProp<LoadingDensity>("md"),
} as const;
