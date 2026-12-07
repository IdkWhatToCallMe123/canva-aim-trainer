<template>
  <div class="flex flex-col items-center justify-center gap-20 h-[100vh]">
    <h1 class="title">Welcome to my game! 🥶</h1>
    <nuxt-link to="/game"><button>Start</button></nuxt-link>
  </div>
</template>

<style lang="postcss">
.title {
  @apply text-[44px] font-semibold;
  font-family: "Great Vibes", cursive;
}
</style>
