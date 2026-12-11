<script setup lang="ts">
import { useTargetPainter } from "~/composeables/use-target-painter";
import NumberFlow from "@number-flow/vue";
import { useTimeCounter } from "~/composeables/useTimeCounter";

const gameInProgress = defineModel<boolean>("gameInProgress", {
  required: true,
});
const score = defineModel<number>("score", {
  default: 0,
});

const { width, height } = useWindowSize();

onMounted(() => {
  if (gameInProgress.value === true) {
    startCountdown();
  }
});

watch(gameInProgress, (value) => {
  if (value === true) {
    startCountdown();
  } else {
    stop();
  }
});

const canvas = useTemplateRef<HTMLCanvasElement | null>("canvas");
const { paintTarget, hitTest } = useTargetPainter({
  canvas: canvas,
});

function onClick(e: PointerEvent) {
  const didHit = hitTest(e);
  if (didHit) {
    score.value++;
  } else {
    score.value--;
  }
}

const gameDone = ref(false);

const { time: remaining, start: startCountdown } = useTimeCounter({
  countDown: true,
  startAt: 5,
  interval: 1000,
  onUpdate: (t) => {
    if (t !== 0) return;
    paintTarget();
    start();
  },
});

const { start, stop, time } = useTimeCounter({
  countDown: true,
  startAt: 30,
  interval: 1000,
  onUpdate: (t) => {
    if (t !== 0) return;
    gameInProgress.value = false;
  },
});
</script>

<template>
  <div class="relative">
    <template v-if="!gameDone">
      <div class="absolute top-0 left-0 w-full h-screen bg-black" />
      <img
        alt=""
        class="w-full h-screen object-cover opacity-50"
        src="https://images.unsplash.com/photo-1782324230822-cb910ad1734d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />

      <canvas
        class="absolute top-0 left-0 cursor-crosshair"
        @click="onClick"
        ref="canvas"
        :width="width"
        :height="height"
      />
      <div
        class="fixed top-4 left-[50%] translate-x-[-50%] text-white/90 text-center"
      >
        <div class="font-semibold text-[18px]">Score: {{ score }}</div>
        <div>{{ time }}s left</div>
      </div>
      <div
        v-if="remaining !== 0"
        class="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-100px] text-white/90 flex flex-col items-center select-none"
      >
        <p class="text-[20px]">Get ready!</p>
        <NumberFlow :value="remaining" class="text-[64px] font-semibold" />
      </div>
    </template>
  </div>
</template>
