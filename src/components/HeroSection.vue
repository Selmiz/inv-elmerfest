<template>
  <section id="inicio" class="relative min-h-[100vh] md:h-[100vh] flex items-center justify-center bg-cover bg-fixed bg-center bg-[url('/fotos/marissa.jpg')] backdrop-blur-2xl py-20 md:py-0 w-full">
   <div class="absolute inset-0 bg-black/50"></div>

    <!-- Container for both cards -->
    <div class="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 w-[95vw] max-w-[1100px] px-4 md:translate-y-[200px] lg:translate-y-[240px] fade-in">
      
      <!-- Card 1: Information Card -->
      <div class="relative tarj px-6 py-8 md:px-8 md:py-10 w-full max-w-[360px] md:max-w-[480px] bg-[#BFCFBB]/80 backdrop-blur-sm rounded-[40px] shadow-[0_15px_35px_rgba(0,0,0,0.15)] flex flex-col justify-center text-center transition-all duration-500 hover:scale-[1.02] border border-white/20">
        <h3 
          class="font-['Montserrat',sans-serif] uppercase text-[1.1rem] md:text-[1.3rem] text-white mb-3 tracking-[3px] transition-all duration-[1200ms] ease-out transform"
          :class="animateText ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'"
        >
          Mi Graduación
        </h3>
        
        <div class="space-y-4">
          <!-- Centered Name with Non-Breaking Words & Letter Stagger Animation -->
          <h1 class="font-parisienne nombre font-normal text-center text-[#192E03] text-[3rem] md:text-[4rem] m-0 leading-[1.1] drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] flex flex-wrap justify-center" style="font-family: 'Parisienne', cursive;">
            <span 
              v-for="(word, wIndex) in nameWords" 
              :key="wIndex" 
              class="inline-block whitespace-nowrap mx-[0.12em]"
            >
              <span 
                v-for="charObj in word" 
                :key="charObj.index" 
                class="inline-block transition-all duration-700 ease-out transform"
                :class="animateText ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'"
                :style="{ transitionDelay: `${charObj.index * 45}ms` }"
              >{{ charObj.char }}</span>
            </span>
          </h1>

           <div class="w-full overflow-hidden rounded-[30px] border-2 border-white/50 shadow-[0_8px_20px_rgba(0,0,0,0.15)]">
            <img 
              src="/fotos/marissa.jpg" 
              alt="María Isabel Casas Valencia" 
              class="w-full h-[320px] md:h-[380px] object-cover hover:scale-105 transition-transform duration-700 ease-in-out" 
            />
          </div>
          
          <!-- Centered Career with Non-Breaking Words & Letter Stagger Animation -->
          <h3 class="font-lobster carr font-normal text-[#344C3D] text-[1.8rem] md:text-[2.2rem] my-2 leading-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] flex flex-wrap justify-center">
            <span 
              v-for="(word, wIndex) in carrWords" 
              :key="wIndex" 
              class="inline-block whitespace-nowrap mx-[0.12em]"
            >
              <span 
                v-for="charObj in word" 
                :key="charObj.index" 
                class="inline-block transition-all duration-700 ease-out transform"
                :class="animateText ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'"
                :style="{ transitionDelay: `${1200 + (charObj.index * 40)}ms` }"
              >{{ charObj.char }}</span>
            </span>
          </h3>
          
          <p class="font-heading generacion text-[1.3rem] md:text-[2rem] text-[#4D0218] border-y border-y-accent-black inline-block py-1.5 px-4 tracking-[2px] mt-2">
            Generación 2021-2026
          </p>
        </div>
      </div>

    </div>
    
    <!-- Scroll Indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 text-[0.8rem] uppercase tracking-[2px] flex flex-col items-center gap-2 z-20">
      <span>Desliza hacia abajo</span>
      <div class="animate-bounce text-[1.2rem]">↓</div>
    </div>
  </section>
</template>

<script setup>
import { inject, watch, ref } from 'vue';

const showSplash = inject('showSplash');
const animateText = ref(false);

const nameText = "María Isabel Casas Valencia";
const carrText = "Licenciatura en Nutrición";

// Pre-process texts into words and characters with absolute index to prevent mid-word wrapping on mobile while maintaining staggering
const getWordsWithAbsoluteIndices = (text) => {
  let absoluteIndex = 0;
  return text.split(' ').map((word) => {
    const chars = word.split('').map((char) => {
      const obj = { char, index: absoluteIndex };
      absoluteIndex++;
      return obj;
    });
    absoluteIndex++; // Account for the space separator between words
    return chars;
  });
};

const nameWords = getWordsWithAbsoluteIndices(nameText);
const carrWords = getWordsWithAbsoluteIndices(carrText);

watch(showSplash, (val) => {
  if (!val) {
    // Start stagger letter-by-letter animation after splash transitions out
    animateText.value = true;
  }
}, { immediate: true });

</script>

<style scoped>
.generacion {
  font-size: 1.4rem; /* slightly larger */
  animation: pulse-slow 6s infinite ease-in-out;
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.5;
    text-shadow: 0 0 0px rgba(77, 2, 24, 0);
  }
  50% {
    opacity: 1;
    text-shadow: 0 0 10px rgba(77, 2, 24, 0.3);
  }
}
</style>
