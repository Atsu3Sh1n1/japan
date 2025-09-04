<template>
  <form @submit.prevent="doLookup" class="zip-form">
  <label for="zip">Zip Code</label>
    <div class="row">
      <input
        id="zip"
        type="text"
        inputmode="numeric"
        v-model="zip"
        placeholder="e.g. 670-0012"
        maxlength="8"
        @input="normalize"
        required
      />
      <button type="submit">Search</button>
    </div>
  <p class="help">Hyphen is optional. Enter 7 digits to search.</p>
  <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { lookupByPostal } from '../composables/usePostalLookup'

const zip = ref('')
const error = ref<string | null>(null)

function normalize() {
  // 半角数字とハイフンのみ許可、全角→半角
  zip.value = zip.value
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xFEE0))
    .replace(/[^0-9-]/g, '')
    .slice(0, 8)
}

async function doLookup() {
  error.value = null
  const digits = zip.value.replace(/-/g, '')
  if (digits.length !== 7) {
  error.value = 'Please enter a 7-digit zip code.'
    return
  }
  const res = await lookupByPostal(digits)
  if (!res) {
  error.value = 'No data found for this zip code.'
    emit('resolved', null)
  } else {
    emit('resolved', res)
  }
}

const emit = defineEmits<{ (e: 'resolved', payload: any): void }>()
</script>

<style scoped>
.zip-form { border: 1px solid #ddd; padding: 16px; border-radius: 8px; background: #fafafa; }
label { display: block; font-weight: 600; margin-bottom: 6px; }
.row { display: flex; gap: 8px; }
input { flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; }
button { padding: 10px 16px; border: none; border-radius: 6px; cursor: pointer; }
.help { color: #666; margin-top: 8px; font-size: 0.9rem; }
.error { color: #b00020; margin-top: 8px; }
</style>
