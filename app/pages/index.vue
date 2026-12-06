<script setup>
usePageMetadata('', '市川・浦安・江戸川を中心に活動する、情報処理を学ぶ学生とITエンジニアのための地域コミュニティです。')
</script>

<template>
  <section class="hero shell">
    <div class="intro">
      <p class="local"><i class="station" aria-hidden="true"></i> 市川・浦安・江戸川</p>
      <h1>沿線で出会って<br>一緒に<span>学ぶ。</span></h1>
      <p class="summary">Keiyo-Bay.devは、市川・浦安・江戸川を中心に、情報処理を学ぶ学生とITエンジニアがもくもく会やLT会で交流する地域コミュニティです。</p>
      <NuxtLink class="textlink" to="/welcome">はじめての方へ <span aria-hidden="true">→</span></NuxtLink>
    </div>
    <img src="/community.png" width="1536" height="1024" fetchpriority="high" alt="湾岸を望む部屋で、学生とエンジニアがノートPCを囲んで交流するイラスト">
  </section>
  <div class="shell">
    <JoinLinks />
    <NuxtLink class="textlink mt-3 inline-block" to="/code-of-conduct">行動規範を読む <span aria-hidden="true">→</span></NuxtLink>
  </div>
  <section class="shell newsblock">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-6"><h2 class="flex items-center gap-3"><img src="/keiyo-bay.svg" width="32" height="32" alt="">お知らせ</h2><NuxtLink class="textlink" to="/news">すべてのお知らせを見る →</NuxtLink></div>
    <NewsList :limit="5" />
  </section>
</template>
