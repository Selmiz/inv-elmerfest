<template>
  <section ref="sectionRef" class="py-5 px-8 bg-[url('/fotos/fondo/agradecimiento-mv.png')] md:bg-[url('/fotos/fondo/agradecimiento.png')] bg-cover bg-center bg-no-repeat text-center relative min-h-screen md:min-h-[50vh] flex items-center justify-center w-full">
     <div class="absolute inset-0 bg-[#CEFAFE]/50 backdrop-blur-none"></div>
    <div class="max-w-[800px] w-full mx-auto fade-in">
      
      <!-- Staggered Letter Entrance Animation for Title -->
      <h2 class="font-sniglet subtitulo text-[#344C3D] text-[2.2rem] sm:text-[3.5rem] mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] leading-tight flex flex-wrap justify-center">
        <span 
          v-for="(word, wIndex) in titleWords" 
          :key="wIndex" 
          class="inline-block whitespace-nowrap mx-[0.12em]"
        >
          <span 
            v-for="charObj in word" 
            :key="charObj.index" 
            class="inline-block transition-all duration-700 ease-out transform"
            :class="animateText ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'"
            :style="{ transitionDelay: `${charObj.index * 40}ms` }"
          >{{ charObj.char }}</span>
        </span>
      </h2><br>

      <!-- Smooth Slide & Fade Entrance for Countdown Circles -->
      <div 
        class="grid grid-cols-2 place-items-center border-accent-gold sm:flex sm:justify-center gap-y-6 gap-x-6 sm:gap-10 mx-auto max-w-[320px] sm:max-w-none transition-all duration-1000 ease-out transform"
        :class="animateText ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'"
        style="transition-delay: 500ms;"
      >
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-sarpanch text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ days }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Días</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-sarpanch text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ hours }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Hrs</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-sarpanch text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ minutes }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Min</span>
        </div>
        <div class="flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-white rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <span class="font-sarpanch text-[2.2rem] sm:text-[2.5rem] font-semibold text-text-main leading-none">{{ seconds }}</span>
          <span class="text-[0.7rem] sm:text-[0.85rem] uppercase tracking-[1px] text-text-muted mt-1">Seg</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const targetDate = new Date('2026-07-11T14:30:00-06:00').getTime();

const days = ref(0);
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

const sectionRef = ref(null);
const animateText = ref(false);
let timer = null;
let observer = null;

const titleText = "Ya pronto festejaremos...";

// Pre-process words and indices for staggered letters
const getWordsWithAbsoluteIndices = (text) => {
  let absoluteIndex = 0;
  return text.split(' ').map((word) => {
    const chars = word.split('').map((char) => {
      const obj = { char, index: absoluteIndex };
      absoluteIndex++;
      return obj;
    });
    absoluteIndex++; // account for space between words
    return chars;
  });
};

const titleWords = getWordsWithAbsoluteIndices(titleText);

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

  // Setup Intersection Observer to trigger entrance animation when scrolled into view
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateText.value = true;
        if (observer) observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15 // triggers when 15% of the section is visible
  });

  if (sectionRef.value) {
    observer.observe(sectionRef.value);
  }
});

onUnmounted(() => {
  clearInterval(timer);
  if (observer) {
    observer.disconnect();
  }
});
</script>
