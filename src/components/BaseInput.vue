<script setup lang="ts">
import { computed } from 'vue'

/*
  BaseInput.vue
  - Lightweight input wrapper that supports `v-model` (`modelValue` + `update:modelValue`).
  - Accepts `labelClass` and `inputClass` for Tailwind customization, and will also
    merge any `class` attribute passed to the component onto the root wrapper.
  - Supports `textarea` via the `textarea` boolean prop.
*/
const props = withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    type?: string
    name?: string
    modelValue?: string | number | null
    tag?: string
    required?: boolean
    min?: number | string
    max?: number | string
    labelClass?: string
    inputClass?: string
    textarea?: boolean
  }>(),
  { type: 'text', modelValue: '', required: false, labelClass: '', inputClass: '', textarea: false },
)

const emit = defineEmits(['update:modelValue'])

const id = computed(() => props.tag || props.name || `input-${Math.random().toString(36).slice(2, 8)}`)

const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div :class="['flex flex-col', $attrs.class]">
    <label v-if="props.label" :for="id" :class="['mb-2 text-sm font-medium text-slate-700', props.labelClass]">
      {{ props.label }}
    </label>

    <textarea v-if="props.textarea" :id="id" :name="props.name" :placeholder="props.placeholder"
      :value="props.modelValue" @input="updateValue" :required="props.required" :min="props.min" :max="props.max"
      :class="[
        'w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20',
        props.inputClass,
      ]"></textarea>

    <input v-else :id="id" :type="props.type" :name="props.name" :placeholder="props.placeholder"
      :value="props.modelValue" @input="updateValue" :required="props.required" :min="props.min" :max="props.max"
      :class="[
        'w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20',
        props.inputClass,
      ]" />
  </div>
</template>
