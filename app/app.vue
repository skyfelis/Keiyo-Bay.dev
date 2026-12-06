<script setup>
useHead({ titleTemplate: title => title ? title + ' | Keiyo-Bay.dev' : 'Keiyo-Bay.dev' })
</script>
<template>
  <div class="site-layout">
    <a class="skip" href="#main">本文へ</a>
    <header class="shell flex flex-wrap items-center justify-between gap-3 py-5">
      <NuxtLink to="/" class="brand"><img class="brand-mark" src="/keiyo-bay.svg" width="34" height="34" alt="">Keiyo-Bay<span>.dev</span></NuxtLink>
      <nav aria-label="メインメニュー" class="flex items-center gap-4 sm:gap-8 text-sm font-bold">
        <NuxtLink to="/about">Keiyo-Bay.devとは</NuxtLink><NuxtLink to="/news">お知らせ</NuxtLink>
      </nav>
    </header>
    <main id="main"><NuxtPage /></main>
    <footer><div class="shell flex flex-wrap justify-between items-center gap-x-4 gap-y-1 py-3"><NuxtLink class="brand" to="/">Keiyo-Bay<span>.dev</span></NuxtLink><span class="text-sm">市川・浦安・江戸川</span></div></footer>
  </div>
</template>
