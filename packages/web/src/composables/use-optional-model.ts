import { computed, ref, watch } from "vue";

export function useOptionalModel<T, Key extends string = string>(options: {
  props: Record<string, unknown>;
  emit(event: `update:${Key}`, value: T): void;
  modelName: Key;
  defaultValue?: T;
}) {
  const { props, emit, modelName, defaultValue } = options;
  const external = () => props[modelName] as T | undefined;
  const inner = ref<T>(defaultValue as T);
  watch(
    external,
    (value) => {
      if (value !== undefined) inner.value = value;
    },
    { immediate: true },
  );
  return computed<T>({
    get() {
      const value = external();
      return value === undefined ? inner.value : value;
    },
    set(value) {
      inner.value = value;
      emit(`update:${modelName}`, value);
    },
  });
}
