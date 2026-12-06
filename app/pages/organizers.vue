<script setup>
usePageMetadata('運営者の紹介', 'Keiyo-Bay.devを個人で運営する深瀬みおりのプロフィールと公式リンクです。')
</script>

<template>
  <GuidePage>
    <h1>運営者の紹介</h1>
    <div class="bodycopy">
      <p>Keiyo-Bay.devは、深瀬みおりが個人で運営しています。</p>
      <h2>深瀬みおり</h2>
      <div class="flex flex-col items-start gap-5 sm:flex-row">
        <img src="/miori-portrait.png" alt="深瀬みおりのプロフィール画像"
          width="144" height="144" class="size-36 rounded-2xl bg-[#edf1e7] object-cover object-top">
        <div>
          <p class="first:mt-0">情報セキュリティと情報法を学ぶVTuberです。好きな言語はRust、C++、Python、TypeScript。趣味は自作キーボードと読書で、猫と紅茶が好きです。</p>
          <ul>
            <li><a href="https://x.com/skyfelis">X（@skyfelis）</a></li>
            <li><a href="https://cats.skyfelis.jp/">深瀬みおり公式サイト</a></li>
          </ul>
        </div>
      </div>
    </div>
  </GuidePage>
</template>
