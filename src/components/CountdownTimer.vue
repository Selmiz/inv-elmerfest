<template>
  <section ref="sectionRef" class="py-20 px-6 text-center relative min-h-screen md:min-h-[60vh] flex items-center justify-center w-full overflow-hidden select-none [clip-path:inset(0)]">
    
    <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <img src="/fotos/fondo/water2.webp" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>

    <!-- Fixed Background Gradient -->
     <!-- <div class="absolute inset-0 pointer-events-none z-0">
      <div class="absolute md:fixed inset-0 w-full h-full bg-gradient-to-b from-[#FFE894] to-[#00d1ff] pointer-events-none"></div>
    </div> -->

    <div class="max-w-[800px] w-full mx-auto relative z-10 fade-in px-2">
      
      <!-- Staggered Letter Entrance Animation for Title -->
      <h2 class="font-lobster title text-[#FDC745] text-[2.8rem] sm:text-[3.8rem] mb-8 drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)] leading-none flex flex-wrap justify-center">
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
      </h2>

      <!-- Pool/Beach Rings styled Countdown Circles -->
      <div 
        class="grid grid-cols-2 place-items-center sm:flex sm:justify-center gap-y-6 gap-x-6 sm:gap-8 mx-auto max-w-[320px] sm:max-w-none transition-all duration-1000 ease-out transform"
        :class="animateText ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'"
        style="transition-delay: 450ms;"
      >
        <!-- Days -->
        <div class="flex flex-col items-center justify-center w-[120px] h-[120px] sm:w-[130px] sm:h-[130px] bg-white rounded-full shadow-[0_10px_25px_rgba(0,92,158,0.15)] border-4 border-[#FF5E62] hover:scale-105 transition-transform duration-300">
          <span class="font-sniglet text-[2.4rem] sm:text-[2.6rem] font-bold text-[#FF5E62] leading-none">{{ days }}</span>
          <span class="font-['Quicksand',sans-serif] text-[0.7rem] sm:text-[0.8rem] font-bold uppercase tracking-[1.5px] text-gray-500 mt-1">Días</span>
        </div>
        
        <!-- Hours -->
        <div class="flex flex-col items-center justify-center w-[120px] h-[120px] sm:w-[130px] sm:h-[130px] bg-white rounded-full shadow-[0_10px_25px_rgba(0,92,158,0.15)] border-4 border-[#00D1FF] hover:scale-105 transition-transform duration-300">
          <span class="font-sniglet text-[2.4rem] sm:text-[2.6rem] font-bold text-[#00A3FF] leading-none">{{ hours }}</span>
          <span class="font-['Quicksand',sans-serif] text-[0.7rem] sm:text-[0.8rem] font-bold uppercase tracking-[1.5px] text-gray-500 mt-1">Horas</span>
        </div>
        
        <!-- Minutes -->
        <div class="flex flex-col items-center justify-center w-[120px] h-[120px] sm:w-[130px] sm:h-[130px] bg-white rounded-full shadow-[0_10px_25px_rgba(0,92,158,0.15)] border-4 border-[#FFD25E] hover:scale-105 transition-transform duration-300">
          <span class="font-sniglet text-[2.4rem] sm:text-[2.6rem] font-bold text-[#FF9800] leading-none">{{ minutes }}</span>
          <span class="font-['Quicksand',sans-serif] text-[0.7rem] sm:text-[0.8rem] font-bold uppercase tracking-[1.5px] text-gray-500 mt-1">Minutos</span>
        </div>
        
        <!-- Seconds -->
        <div class="flex flex-col items-center justify-center w-[120px] h-[120px] sm:w-[130px] sm:h-[130px] bg-white rounded-full shadow-[0_10px_25px_rgba(0,92,158,0.15)] border-4 border-[#00E676] hover:scale-105 transition-transform duration-300 animate-pulse-slow">
          <span class="font-sniglet text-[2.4rem] sm:text-[2.6rem] font-bold text-[#00C853] leading-none">{{ seconds }}</span>
          <span class="font-['Quicksand',sans-serif] text-[0.7rem] sm:text-[0.8rem] font-bold uppercase tracking-[1.5px] text-gray-500 mt-1">Segundos</span>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const targetDate = new Date('2026-07-03T13:00:00-06:00').getTime();

const days = ref(0);
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

const sectionRef = ref(null);
const animateText = ref(false);
let timer = null;
let observer = null;

const titleText = "¡Ya casi es hora del chapuzón...!";

// Split words and characters for staggering entrance
const getWordsWithAbsoluteIndices = (text) => {
  let absoluteIndex = 0;
  return text.split(' ').map((word) => {
    const chars = word.split('').map((char) => {
      const obj = { char, index: absoluteIndex };
      absoluteIndex++;
      return obj;
    });
    absoluteIndex++; // space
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

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateText.value = true;
        if (observer) observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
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

<style scoped>
@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(4deg); }
}
.animate-bob {
  animation: bob 3.8s ease-in-out infinite;
}
.title {
  filter: drop-shadow(3px 3px 0px #1E1A4D) drop-shadow(5px 5px 12px rgba(30, 26, 77, 0.4));
}

@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(8px, -8px) rotate(-3deg); }
}
.animate-float-slow {
  animation: floatSlow 6s ease-in-out infinite;
}

@keyframes pulseSlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}
.animate-pulse-slow {
  animation: pulseSlow 2.5s ease-in-out infinite;
}
</style>
