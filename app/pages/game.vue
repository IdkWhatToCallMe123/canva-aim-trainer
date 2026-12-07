<script setup lang="ts">
const gameInProgress = ref(false);
const score = ref(0);
</script>

<template>
  <GameView
    v-if="gameInProgress"
    v-model:game-in-progress="gameInProgress"
    v-model:score="score"
  />
  <div
    v-else
    class="flex flex-col h-[100dvh] items-center justify-center gap-4"
  >
    <h1 class="title">Game over!!!</h1>
    <p>Final score: {{ score }}</p>
    <button @click="gameInProgress = true">Play again</button>
    <nuxt-link to="/"><button>Go to main menu</button></nuxt-link>
  </div>
</template>

<style lang="postcss">
.title {
  @apply text-[44px] font-semibold;
  font-family: "Great Vibes", cursive;
}
</style>
