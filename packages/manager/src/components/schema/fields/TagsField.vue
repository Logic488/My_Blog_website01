<template>
  <!--
    TagsField — generic free-input tag editor (same interaction as the post
    editor's tags): type + Enter / add button appends a chip, × removes it.
    Registered as the `tags` schema widget; value is a plain string array.
  -->
  <label class="field tags-field">
    <span v-if="label">{{ label }}</span>
    <div class="tags-field__box" :class="{ 'is-disabled': disabled }">
      <span v-for="tag in tags" :key="tag" class="tags-field__chip">
        {{ tag }}
        <button
          type="button"
          class="tags-field__remove"
          :disabled="disabled"
          :aria-label="`remove ${tag}`"
          @click="remove(tag)"
        >×</button>
      </span>
      <input
        v-model="input"
        class="tags-field__input"
        type="text"
        :placeholder="placeholder || t('editor.addTagPlaceholder')"
        :disabled="disabled"
        @keyup.enter.prevent="add"
      />
      <button
        type="button"
        class="tags-field__add"
        :disabled="disabled || !input.trim()"
        @click="add"
      >{{ t('editor.addTag') }}</button>
    </div>
    <small v-if="hint" class="tags-field__hint">{{ hint }}</small>
  </label>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps<{
  modelValue?: unknown
  schema?: Record<string, any>
  label?: string
  hint?: string
  placeholder?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const tags = computed<string[]>(() => {
  // Legacy scalar values (notably creator before it became multi-label) are
  // shown as one chip and become an array on the next edit.
  const source = Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
  const out: string[] = []
  for (const raw of source) {
    const tag = String(raw ?? '').trim()
    if (tag && !out.includes(tag)) out.push(tag)
  }
  return out
})

const input = ref('')

function add() {
  const value = input.value.trim()
  input.value = ''
  if (!value || tags.value.includes(value)) return
  emit('update:modelValue', [...tags.value, value])
}

function remove(tag: string) {
  emit('update:modelValue', tags.value.filter((v) => v !== tag))
}
</script>

<style scoped>
.tags-field { display: flex; flex-direction: column; gap: 0.4rem; }
.tags-field__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background: transparent;
}
.tags-field__box.is-disabled { opacity: 0.6; }
.tags-field__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: var(--hover, rgba(127, 127, 127, 0.15));
  color: var(--accent, inherit);
  font-size: 0.82rem;
  font-weight: 600;
}
.tags-field__remove {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1;
  padding: 0 0.1rem;
  opacity: 0.7;
}
.tags-field__remove:hover { opacity: 1; }
.tags-field__input {
  flex: 1 1 120px;
  min-width: 100px;
  border: none;
  outline: none;
  background: transparent;
  color: inherit;
  font-size: 0.88rem;
  padding: 0.2rem 0.25rem;
}
.tags-field__add {
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-size: 0.82rem;
  padding: 0.25rem 0.7rem;
  cursor: pointer;
}
.tags-field__add:disabled { opacity: 0.45; cursor: default; }
.tags-field__hint { opacity: 0.7; font-size: 0.78rem; }
</style>