<script setup lang="ts">
import type { FormValidation } from "../../src/index";
import { ref } from "vue";
import InkAutoForm from "../../src/components/inkAutoForm/inkAutoForm.vue";
import InkButton from "../../src/components/inkButton/inkButton.vue";
import type { JSONSchema } from "../../src/components/inkAutoForm/inkAutoForm";

const basicTextSchema: JSONSchema = {
  type: "object",
  properties: {
    name: {
      type: "string",
      title: "Full Name",
      description: "Enter your full name",
    },
    email: {
      type: "string",
      title: "Email Address",
      description: "Enter your email",
      pattern: "^[^@]+@[^@]+\\.[^@]+$",
    },
    age: {
      type: "integer",
      title: "Age",
      minimum: 0,
      maximum: 150,
    },
  },
  required: ["name", "email"],
};

const basicFormData = ref({
  name: "",
  email: "",
  age: undefined,
});

const textareaSchema: JSONSchema = {
  type: "object",
  properties: {
    bio: {
      type: "string",
      title: "Biography",
      description: "Tell us about yourself",
      maxLength: 500,
    },
  },
};

const textareaFormData = ref({
  bio: "",
});

const switchSchema: JSONSchema = {
  type: "object",
  properties: {
    notifications: {
      type: "boolean",
      title: "Enable Notifications",
      default: true,
    },
    newsletter: {
      type: "boolean",
      title: "Subscribe to Newsletter",
      default: false,
    },
  },
};

const switchFormData = ref({
  notifications: true,
  newsletter: false,
});

const dropdownSchema: JSONSchema = {
  type: "object",
  properties: {
    country: {
      type: "string",
      title: "Country",
      enum: ["USA", "Canada", "UK", "Australia", "Germany"],
    },
    role: {
      type: ["string", "null"],
      title: "Role",
      enum: ["Admin", "User", "Guest", null],
      default: "User",
    },
  },
  required: ["country"],
};

const dropdownFormData = ref({
  country: "",
  role: "User",
});

const dateTimeSchema: JSONSchema = {
  type: "object",
  properties: {
    birthDate: {
      type: "string",
      format: "date",
      title: "Birth Date",
    },
    appointmentTime: {
      type: "string",
      format: "time",
      title: "Appointment Time",
    },
    eventDateTime: {
      type: "string",
      format: "date-time",
      title: "Event Date & Time",
    },
  },
};

const dateTimeFormData = ref({
  birthDate: "",
  appointmentTime: "",
  eventDateTime: "",
});

const defaultValuesSchema: JSONSchema = {
  type: "object",
  properties: {
    username: {
      type: "string",
      title: "Username",
      default: "guest",
    },
    theme: {
      type: "string",
      title: "Theme",
      enum: ["light", "dark", "auto"],
      default: "auto",
    },
    autoSave: {
      type: "boolean",
      title: "Auto Save",
      default: true,
    },
  },
};

const defaultValuesFormData = ref({});

const validationSchema: JSONSchema = {
  type: "object",
  properties: {
    username: {
      type: "string",
      title: "Username",
      minLength: 3,
      maxLength: 20,
    },
    password: {
      type: "string",
      title: "Password",
      minLength: 8,
    },
    age: {
      type: "integer",
      title: "Age",
      minimum: 18,
      maximum: 100,
    },
  },
  required: ["username", "password"],
};

const validationFormData = ref({
  username: "ab",
  password: "123",
  age: 15,
});

const invalidSchema: JSONSchema = { type: "object", properties: {} };

const invalidFormData = ref({});

const complexSchema: JSONSchema = {
  type: "object",
  properties: {
    firstName: {
      type: "string",
      title: "First Name",
    },
    lastName: {
      type: "string",
      title: "Last Name",
    },
    isStudent: {
      type: "boolean",
      title: "Are you a student?",
      default: false,
    },
    level: {
      type: "string",
      title: "Education Level",
      enum: ["High School", "Bachelor", "Master", "PhD"],
    },
    graduationDate: {
      type: "string",
      format: "date",
      title: "Graduation Date",
    },
    comments: {
      type: "string",
      title: "Additional Comments",
      maxLength: 200,
    },
  },
  required: ["firstName", "lastName", "level"],
};

const complexFormData = ref({});
const retainedData = ref({ name: "existing", count: 0, enabled: false, date: "2024-02-29" });
const retainedValidation = ref<FormValidation>();
const retainedSchema: JSONSchema = {
  type: "object",
  properties: {
    name: { type: "string", default: "default" },
    count: { type: "integer", default: 9 },
    enabled: { type: "boolean", default: true },
    date: { type: "string", format: "date" },
  },
  required: ["name", "count"],
};
const nestedSchema: JSONSchema = {
  type: "object",
  properties: {
    public_url: { type: ["string", "null"], title: "Public URL" },
    empty_text: { type: ["string", "null"], title: "Empty text" },
    optional_text: { type: "string", title: "Optional text" },
    include_private: { type: "boolean", title: "Include private" },
    parameters: { $ref: "#/$defs/Parameters" },
    exclusions: { anyOf: [{ $ref: "#/$defs/Exclusions" }, { type: "null" }] },
  },
  required: ["parameters"],
  $defs: {
    Parameters: {
      type: "object",
      properties: {
        host: { type: "string" },
        password: { type: "string", format: "password" },
        folders: { type: "array", items: { type: "string" } },
      },
      required: ["host", "password"],
    },
    Exclusions: {
      type: "object",
      properties: { names: { type: "array", items: { type: "string" } } },
    },
  },
};
const nestedData = ref<Record<string, unknown>>({
  public_url: null,
  empty_text: "",
  include_private: false,
  parameters: { host: "mail.example.com", password: "example-secret", folders: ["Inbox"] },
  exclusions: null,
});
const nestedDisabled = ref(false);
</script>

<template>
  <Story title="Forms/AutoForm" :layout="{ type: 'single', iframe: false }">
    <Variant title="Text Fields with Validation">
      <InkAutoForm :schema="basicTextSchema" v-model:form-data="basicFormData" layout="col" />
      <pre class="story-debug">{{ basicFormData }}</pre>
    </Variant>

    <Variant title="Textarea (Long Text)">
      <InkAutoForm :schema="textareaSchema" v-model:form-data="textareaFormData" layout="col" />
      <pre class="story-debug">{{ textareaFormData }}</pre>
    </Variant>

    <Variant title="Boolean Switches">
      <InkAutoForm :schema="switchSchema" v-model:form-data="switchFormData" layout="col" />
      <pre class="story-debug">{{ switchFormData }}</pre>
    </Variant>

    <Variant title="Dropdown (Enum Values)">
      <InkAutoForm :schema="dropdownSchema" v-model:form-data="dropdownFormData" layout="col" />
      <pre class="story-debug">{{ dropdownFormData }}</pre>
    </Variant>

    <Variant title="Date and Time Pickers">
      <InkAutoForm :schema="dateTimeSchema" v-model:form-data="dateTimeFormData" layout="col" />
      <pre class="story-debug">{{ dateTimeFormData }}</pre>
    </Variant>

    <Variant title="Default Values from Schema">
      <InkAutoForm
        :schema="defaultValuesSchema"
        v-model:form-data="defaultValuesFormData"
        layout="col"
      />
      <pre class="story-debug">{{ defaultValuesFormData }}</pre>
    </Variant>

    <Variant title="Validation Errors">
      <InkAutoForm :schema="validationSchema" v-model:form-data="validationFormData" layout="col" />
      <pre class="story-debug">{{ validationFormData }}</pre>
    </Variant>

    <Variant title="Invalid Schema Handling">
      <InkAutoForm :schema="invalidSchema" v-model:form-data="invalidFormData" layout="col" />
    </Variant>

    <Variant title="Complex Form (Mixed Field Types)">
      <InkAutoForm :schema="complexSchema" v-model:form-data="complexFormData" layout="col" />
      <pre class="story-debug">{{ complexFormData }}</pre>
    </Variant>

    <Variant title="Inline Layout">
      <InkAutoForm :schema="basicTextSchema" :form-data="{}" layout="inline" />
    </Variant>

    <Variant title="Row Layout">
      <InkAutoForm :schema="basicTextSchema" :form-data="{}" layout="row" />
    </Variant>
    <Variant title="Existing values, numeric and date boundaries">
      <InkAutoForm
        v-model:form-data="retainedData"
        :schema="retainedSchema"
        @validation="retainedValidation = $event"
      />
      <p>校验：{{ retainedValidation?.status }}</p>
      <pre class="story-debug">{{ retainedData }}</pre>
    </Variant>
    <Variant title="Nested credentials, arrays and nullable values">
      <InkButton
        :text="nestedDisabled ? '启用字段' : '禁用字段'"
        @click="nestedDisabled = !nestedDisabled"
      />
      <InkAutoForm
        v-model:form-data="nestedData"
        :schema="nestedSchema"
        :disabled="nestedDisabled"
      />
      <pre class="story-debug">{{ nestedData }}</pre>
    </Variant>
  </Story>
</template>

<style lang="scss" scoped>
@use "@inkcre/ui-web/styles/mixins" as *;
@use "@inkcre/ui-web/styles/functions" as *;

.story-debug {
  @include apply-font(body-sm, mono);
  margin-top: sys-var(space, md);
  padding: sys-var(space, sm);
  background: sys-var(color, surface, subtle);
  color: sys-var(color, text, base);
  max-height: 200px;
  overflow: auto;
}
</style>
