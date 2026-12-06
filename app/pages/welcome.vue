<script setup>
usePageMetadata('はじめての方へ', '初めて参加する方へ。もくもく会とLT会の内容、connpassでの申し込み、Discordでの交流を案内します。')
</script>
<template>
  <GuidePage>
    <h1>はじめての方へ</h1>
    <div class="bodycopy">
      <p>学校の課題を少し進めたい。作ったものを誰かに見せたい。Keiyo-Bay.devでは、そんな学生やエンジニアが集まって、もくもく会やLT会を開きます。</p>
      <h2>もくもく会とLT会の違い</h2>
      <p><strong>もくもく会</strong>は、各自が取り組みたいことを持ち寄る会です。勉強中の本を読み進めたり、個人開発の続きを書いたり、自分のペースで作業します。</p>
      <p><strong>LT会</strong>のLTは「ライトニングトーク」の略です。授業で試したことや開発で気づいたことを短く発表して、経験を共有します。</p>
      <h2>イベントに申し込む・普段の交流に加わる</h2>
      <p>参加したい会があれば、connpassでその回の日時・会場・募集内容を確認して申し込んでください。日頃の技術の話や雑談にはDiscordを使っています。</p>
      <p>参加前に<NuxtLink to="/code-of-conduct">行動規範</NuxtLink>をご確認ください。困ったときの相談方法も掲載しています。</p>
    </div>
    <JoinLinks />
  </GuidePage>
</template>
