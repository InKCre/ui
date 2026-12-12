import { watch, onBeforeUnmount, type Ref } from "vue";

export function useNativeDialog(
  element: Ref<HTMLDialogElement | undefined>,
  open: Ref<boolean>,
  modal: () => boolean,
  requestClose: () => void,
) {
  let previousFocus: HTMLElement | null = null;
  watch(
    [element, open, modal],
    ([dialog, visible, isModal]) => {
      if (!dialog) return;
      if (!visible) {
        if (dialog.open) dialog.close();
        return;
      }
      if (dialog.open && dialog.matches(":modal") === isModal) return;
      if (dialog.open) dialog.close();
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (isModal) dialog.showModal();
      else dialog.show();
    },
    { flush: "post" },
  );
  onBeforeUnmount(() => {
    const dialog = element.value;
    const ownsFocus = dialog?.contains(document.activeElement);
    dialog?.close();
    if (ownsFocus && previousFocus?.isConnected) previousFocus.focus();
  });

  // 原生 cancel 可能不可取消。按下 Escape 时先交给当前层的关闭策略。
  return function onDismiss(event: Event) {
    if (event.defaultPrevented || (event instanceof KeyboardEvent && event.isComposing)) return;
    event.preventDefault();
    event.stopPropagation();
    requestClose();
  };
}
