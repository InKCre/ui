<script setup lang="ts">
import { ref } from "vue";
import InkPopup from "../../src/components/inkPopup/inkPopup.vue";
import InkTooltip from "../../src/components/inkTooltip/inkTooltip.vue";

const open = ref(false);
const modal = ref(true);
const allowEscape = ref(true);
</script>

<template>
  <Story title="Feedback/Tooltip" :layout="{ type: 'grid', width: '200px' }">
    <Variant title="Top">
      <InkTooltip v-slot="{ describedby }" content="Tooltip on top" position="top">
        <button
          type="button"
          :aria-describedby="describedby"
          style="padding: 8px 16px; cursor: pointer"
        >
          Hover (Top)
        </button>
      </InkTooltip>
    </Variant>

    <Variant title="Bottom">
      <InkTooltip v-slot="{ describedby }" content="Tooltip on bottom" position="bottom">
        <button
          type="button"
          :aria-describedby="describedby"
          style="padding: 8px 16px; cursor: pointer"
        >
          Hover (Bottom)
        </button>
      </InkTooltip>
    </Variant>

    <Variant title="Left">
      <InkTooltip v-slot="{ describedby }" content="Tooltip on left" position="left">
        <button
          type="button"
          :aria-describedby="describedby"
          style="padding: 8px 16px; cursor: pointer"
        >
          Hover (Left)
        </button>
      </InkTooltip>
    </Variant>

    <Variant title="Right">
      <InkTooltip v-slot="{ describedby }" content="Tooltip on right" position="right">
        <button
          type="button"
          :aria-describedby="describedby"
          style="padding: 8px 16px; cursor: pointer"
        >
          Hover (Right)
        </button>
      </InkTooltip>
    </Variant>

    <Variant title="弹层内按 Escape">
      <label><input v-model="modal" type="checkbox" /> 模态</label>
      <label><input v-model="allowEscape" type="checkbox" /> 允许 Escape 关闭弹层</label>
      <button type="button" @click="open = true">打开弹层</button>
      <InkPopup
        v-model:open="open"
        :scrim="modal"
        :close-on-escape="allowEscape"
        aria-label="退出顺序"
      >
        <InkTooltip v-slot="{ describedby }" content="第一次按 Escape 只隐藏提示">
          <button type="button" :aria-describedby="describedby" @click="open = false">
            关闭弹层
          </button>
        </InkTooltip>
        <p>聚焦按钮后按两次 Escape，先隐藏提示，{{ allowEscape ? "再关闭" : "保留" }}弹层。</p>
      </InkPopup>
    </Variant>

    <Variant title="Long Text">
      <InkTooltip
        v-slot="{ describedby }"
        content="This is a very long tooltip text that should wrap appropriately and not break the layout"
        position="top"
      >
        <button
          type="button"
          :aria-describedby="describedby"
          style="padding: 8px 16px; cursor: pointer"
        >
          Hover for long text
        </button>
      </InkTooltip>
    </Variant>
  </Story>
</template>
