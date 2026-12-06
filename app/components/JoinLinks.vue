<script setup>
const config = useRuntimeConfig()
const entries = [
  { service: 'connpass', action: 'もくもく会・LT会に参加する', url: config.public.connpassUrl },
  { service: 'Discord', action: '普段の交流に参加する', url: config.public.discordUrl }
]
</script>
<template>
  <div class="join grid sm:grid-cols-2 gap-4">
    <component :is="item.url ? 'a' : 'div'" v-for="item in entries" :key="item.service" :href="item.url || undefined" class="join-card">
      <div><strong>{{ item.action }}</strong><small>{{ item.service }}</small></div>
      <span v-if="item.url" aria-hidden="true">↗</span><span v-else class="pending">準備中</span>
    </component>
  </div>
</template>
