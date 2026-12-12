<script setup lang="ts">
import { ref } from "vue";
import InkInput from "../../src/components/inkInput/inkInput.vue";

const basicValue = ref("");
const requiredValue = ref("");
const inlineName = ref("原名称");
const savedName = ref("尚未保存");
const passwordValue = ref("");
const passwordWithToggleValue = ref("");
const allowReveal = ref(true);
const inlinePassword = ref("example");
</script>

<template>
  <Story title="Forms/Input" :layout="{ type: 'single', iframe: false }">
    <Variant title="Column Layout">
      <InkInput v-model="basicValue" label="Full Name" placeholder="Enter your name" layout="col" />
    </Variant>

    <Variant title="Inline Layout">
      <InkInput
        v-model="basicValue"
        label="Email"
        placeholder="email@example.com"
        layout="inline"
      />
    </Variant>

    <Variant title="Optional">
      <InkInput
        v-model="basicValue"
        label="Nickname"
        placeholder="Optional field"
        :required="false"
        layout="col"
      />
    </Variant>

    <Variant title="Required">
      <InkInput
        v-model="requiredValue"
        label="Email Address"
        placeholder="email@example.com"
        :required="true"
        layout="col"
      />
    </Variant>

    <Variant title="Inline Editable">
      <InkInput modelValue="Click to edit this text" type="inline" placeholder="Enter text" />
    </Variant>
    <Variant title="Inline confirmation and cancellation">
      <InkInput v-model="inlineName" type="inline" label="名称" @confirm="savedName = $event" />
      <p>Enter 保存，Escape 或失焦取消。持久化入口收到：{{ savedName }}</p>
    </Variant>

    <Variant title="Password (Default)">
      <InkInput
        v-model="passwordValue"
        label="Password"
        native-type="password"
        placeholder="Enter your password"
        layout="col"
      />
    </Variant>

    <Variant title="只读密码与内联预览">
      <label><input v-model="allowReveal" type="checkbox" /> 允许显隐</label>
      <InkInput
        label="只读密码"
        model-value="example"
        native-type="password"
        :editable="false"
        :show-password-toggle="allowReveal"
      />
      <InkInput v-model="inlinePassword" label="内联密码" type="inline" native-type="password" />
      <p>显示只读密码后取消允许显隐，应立即恢复遮蔽。内联输入确认或取消后仍遮蔽。</p>
    </Variant>

    <Variant title="Password with Toggle">
      <InkInput
        v-model="passwordWithToggleValue"
        label="Password"
        native-type="password"
        :show-password-toggle="true"
        placeholder="Enter your password"
        layout="col"
      />
      <p style="margin-top: 8px; font-size: 0.875rem; color: #666">
        Click the eye icon to toggle password visibility
      </p>
    </Variant>
  </Story>
</template>
