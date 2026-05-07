<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    buttonText: string
    type?: 'button' | 'submit' | 'reset'
    class?: string
  }>(),
  { type: 'button', class: '' },
)

const emit = defineEmits(['clicked'])

const callParent = () => {
  emit('clicked')
}
</script>

<template>
  <button :type="props.type" :class="props.class" @click="callParent">
    {{ buttonText }}
  </button>
</template>
