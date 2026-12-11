import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import type { InjectionKey, Ref } from "vue";

export const buttonDisabledKey: InjectionKey<Readonly<Ref<boolean>>> =
  Symbol("ink-button-disabled");

type ButtonTheme = "subtle" | "primary" | "danger";
type ButtonType = "default" | "square";
type ButtonSize = "md" | "sm";

export const inkButtonProps = {
  nativeType: makeStringProp<"button" | "submit" | "reset">("button"),
  disabled: makeBooleanProp(false),
  text: makeStringProp(),
  icon: makeStringProp(),
  iconPlacement: makeStringProp<"prefix" | "suffix">("prefix"),
  type: makeStringProp<ButtonType>("default"),
  theme: makeStringProp<ButtonTheme>("subtle"),
  size: makeStringProp<ButtonSize>("md"),
  isLoading: makeBooleanProp(false),
} as const;

export const inkButtonEmits = {
  click: (_event: MouseEvent) => true,
} as const;
