<script setup lang="ts">
import { ref } from "vue";
import InkPopup from "../inkPopup/inkPopup.vue";
import InkButton from "../inkButton/inkButton.vue";
import { inkDoubleCheckProps, inkDoubleCheckEmits } from "./inkDoubleCheck";

defineProps(inkDoubleCheckProps);
const emit = defineEmits(inkDoubleCheckEmits);

const popupOpen = ref(false);

const onConfirm = () => {
  popupOpen.value = false;
  emit("confirm");
};
</script>

<template>
  <div class="ink-double-check">
    <div class="ink-double-check__trigger" @click.capture.prevent.stop="popupOpen = true">
      <slot></slot>
    </div>

    <InkPopup
      class="ink-double-check__dialog"
      v-model:open="popupOpen"
      position="center"
      :aria-label="title"
    >
      <div class="ink-double-check__popup">
        <h3 class="ink-double-check__title">{{ title }}</h3>
        <p class="ink-double-check__message">{{ message }}</p>
        <div class="ink-double-check__actions">
          <InkButton :text="cancelText" theme="subtle" @click="popupOpen = false" />
          <InkButton :text="confirmText" theme="danger" @click="onConfirm" />
        </div>
      </div>
    </InkPopup>
  </div>
</template>

<style lang="scss" scoped src="./inkDoubleCheck.scss" />
