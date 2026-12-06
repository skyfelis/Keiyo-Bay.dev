<script setup>
const props = defineProps({ limit: Number })
const { data: articles, error } = await useAsyncData('news-list-' + (props.limit || 'all'), () => {
  const query = queryCollection('news').select('title', 'path', 'date').order('date', 'DESC').order('path', 'ASC')
  if (props.limit) query.limit(props.limit)
  return query.all()
})
if (error.value) throw error.value
</script>
<template>
  <ul v-if="articles?.length" class="newslist">
    <li v-for="article in articles" :key="article.path"><NuxtLink :to="article.path">
      <time :datetime="article.date">{{ article.date.replaceAll('-', '.') }}</time>
      <strong>{{ article.title }}</strong><span aria-hidden="true">→</span>
    </NuxtLink></li>
  </ul>
  <p v-else>お知らせはまだありません。</p>
</template>
