<script setup>
const route = useRoute()
const { data: article, error } = await useAsyncData(route.path, () => queryCollection('news').path(route.path.replace(/\/$/, '')).first())
if (error.value) throw error.value
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Article not found' })
usePageMetadata(article.value.title, article.value.description || article.value.title, 'article')
</script>
<template><article class="reading"><NuxtLink class="back" to="/news">← お知らせ一覧</NuxtLink>
  <p class="local mt-8"><time :datetime="article.date">{{ article.date }}</time></p><h1>{{ article.title }}</h1>
  <ContentRenderer class="bodycopy" :value="article" />
</article></template>
