import { computed, ref, watch } from "vue";

export function useOptionalModel<T>(options: {
  props: Record<string, unknown>;
  emit: (...args: any[]) => void;
  modelName: string;
  defaultValue?: T;
}) {
  const { props, emit, modelName, defaultValue } = options;

  const inner = ref<T>((props[modelName] !== undefined ? props[modelName] : defaultValue) as T);

  const isControlled = computed(() => props[modelName] !== undefined);

  watch(
    () => props[modelName],
    (val) => {
      if (val !== undefined) {
        inner.value = val as T;
      }
    },
  );

  return computed<T>({
    get() {
      return isControlled.value ? (props[modelName] as T) : inner.value;
    },
    set(val: T) {
      inner.value = val;
      emit(`update:${modelName}`, val);
    },
  });
}
