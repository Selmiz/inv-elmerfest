<template>
  <section class="py-20 px-8 bg-[url('/fotos/fondo/padres2.png')] md:bg-[url('/fotos/fondo/fondo-reloj.png')] bg-cover bg-center bg-no-repeat text-center relative min-h-screen md:min-h-[50vh] flex items-center justify-center w-full">
    <div class="max-w-[800px] w-full mx-auto fade-in">
      <h2 class="font-accent text-[#A3044C] text-[3rem] mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">Ya falta menos para Celebrar...</h2>
      <div class="grid grid-cols-2 place-items-center sm:flex sm:justify-center gap-y-6 gap-x-6 sm:gap-10 mx-auto max-w-[320px] sm:max-w-none">
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white border border-accent-gold rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-heading text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ days }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Días</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white border border-accent-gold rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-heading text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ hours }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Hrs</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white border border-accent-gold rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-heading text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ minutes }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Min</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white border border-accent-gold rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-heading text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ seconds }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Seg</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const targetDate = new Date('2026-12-30T15:00:00-06:00').getTime();

const days = ref(0);
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

let timer = null;

const updateCountdown = () => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    clearInterval(timer);
    return;
  }

  days.value = Math.floor(distance / (1000 * 60 * 60 * 24));
  hours.value = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  seconds.value = Math.floor((distance % (1000 * 60)) / 1000);
};

onMounted(() => {
  updateCountdown();
  timer = setInterval(updateCountdown, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>
