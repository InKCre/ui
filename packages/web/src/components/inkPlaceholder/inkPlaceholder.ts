import { makeStringProp } from "../../utils/vue-props";

type PlaceholderState = "empty" | "error";

export const inkPlaceholderProps = {
  state: makeStringProp<PlaceholderState>("empty"),
  illustration: makeStringProp<string>(""),
  title: makeStringProp<string>(""),
  description: makeStringProp<string>(""),
} as const;
