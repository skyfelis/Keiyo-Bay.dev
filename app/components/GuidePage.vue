<template>
  <div class="guide shell">
    <nav aria-label="概要" class="guide-nav">
      <p class="font-bold">概要</p>
      <ul>
        <li><NuxtLink to="/welcome">はじめての方へ</NuxtLink></li>
        <li><NuxtLink to="/about">Keiyo-Bay.devとは</NuxtLink></li>
        <li><NuxtLink to="/mascot">マスコット「べいしぇる」</NuxtLink></li>
        <li><NuxtLink to="/organizers">運営者</NuxtLink></li>
        <li><NuxtLink to="/friends">近隣コミュニティ</NuxtLink></li>
        <li><NuxtLink to="/code-of-conduct">行動規範</NuxtLink></li>
        <li><NuxtLink to="/news">お知らせ</NuxtLink></li>
      </ul>
    </nav>
    <article class="reading"><slot /></article>
  </div>
</template>

<style scoped>
.guide { display: grid; grid-template-columns: minmax(13rem, max-content) minmax(0, 1fr); gap: clamp(2rem, 6vw, 6rem); }
.guide-nav { align-self: start; margin-top: 40px; padding: 15px 0; border-top: 1px solid #cbd4c9; }
.guide-nav ul { margin-top: 12px; }
.guide-nav a { display: block; white-space: nowrap; padding: 8px 12px; border-inline-start: 3px solid transparent; }
.guide-nav a[aria-current="page"] { color: #176960; background: #e5f0e8; border-color: #176960; font-weight: 700; }
.guide .reading { width: min(100%, 860px); margin-inline: 0; }
@media (max-width: 760px) {
  .guide { grid-template-columns: 1fr; gap: 0; }
  .guide-nav { margin-top: 0; }
  .guide-nav ul { display: flex; flex-wrap: wrap; gap: 4px; }
  .guide-nav a { font-size: .85rem; padding: 7px; }
  .guide .reading { padding-top: 0; }
}
</style>
