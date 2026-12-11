import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import type { PropType } from "vue";

export interface InkImageErrorPayload {
  error: Event;
  src: string;
}

export const inkImageProps = {
  src: makeStringProp(),
  alt: makeStringProp(),
  title: makeStringProp(""),
  lazy: makeBooleanProp(true),
  expanded: {
    type: Boolean as PropType<boolean>,
    default: undefined,
  },
} as const;

export const inkImageEmits = {
  expand: () => true,
  close: () => true,
  error: (_payload: InkImageErrorPayload) => true,
  "update:expanded": (_value: boolean) => true,
} as const;
