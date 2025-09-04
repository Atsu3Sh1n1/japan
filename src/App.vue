<template>
  <main class="container">
    <header class="header">
      <h1>Garbage Collection Schedule by Area (Search by Zip Code)</h1>
      <p class="sub">Enter a 7-digit zip code (with or without hyphen) to see the rules and collection days for your area (Demo).</p>
    </header>

    <ZipSearch @resolved="onResolved" />

    <section v-if="result" class="result">
      <h2>Garbage Collection Rules for {{ result.city }}</h2>
      <div class="grid">
        <div class="card">
          <h3>Collection Days</h3>
          <table>
            <tbody>
              <tr v-for="(days, type) in result.schedule" :key="type">
                <th>{{ type }}</th>
                <td>
                  <span v-if="Array.isArray(days)">{{ days.join(', ') }}</span>
                  <span v-else>{{ days }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p class="note">* This data is a sample. For actual operation, please refer to the official information of Himeji City.</p>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ZipSearch from './components/ZipSearch.vue'
import type { LookupResult } from './composables/usePostalLookup'
const result = ref<LookupResult | null>(null)
function onResolved(payload: LookupResult | null) {
  result.value = payload
}
</script>

<style scoped>
.container { max-width: 960px; margin: 0 auto; padding: 24px; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
.header h1 { margin: 0 0 8px; }
.sub { color: #555; margin: 0 0 16px; }
.result { margin-top: 24px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.card { border: 1px solid #ddd; border-radius: 8px; padding: 16px; background: #fff; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid #eee; }
.note { margin-top: 12px; color: #666; font-size: 0.9rem; }
@media (max-width: 720px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
