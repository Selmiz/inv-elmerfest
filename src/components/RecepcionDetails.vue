<template>
  <section ref="sectionRef" class="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-16 md:py-0 w-full select-none transition-all duration-500" id="recepcion">
    
    <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <source srcset="/fotos/fondo/villa.webp" media="(min-width: 768px)">
        <img src="/fotos/fondo/villa1.webp" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>


    <div class="max-w-[1050px] w-full mx-auto relative z-10 flex justify-center px-2">
      
      <!-- Celebration Details Card -->
      <div class="bg-white/60 backdrop-blur-md p-6 sm:p-10 md:p-[3.5rem_2.5rem] rounded-[45px] shadow-[0_20px_45px_rgba(0,92,158,0.2)] border-t-[8px] border-t-[#FDC745] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between w-full max-w-[560px] text-center" id="recepcion-info">
        <div class="flex-grow flex flex-col justify-center items-center">
          
          <!-- Header with Custom Cocktail Glass Icon -->
          <div class="mb-1 w-full text-center flex flex-col items-center">
            <h2 
              class="font-lobster text-[#F54927] text-[3rem] sm:text-[3.8rem] leading-none mb-2 transition-all duration-[1400ms] ease-out transform text-center"
              :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'"
            >
              Fiesta!
            </h2>
            <div class="flex items-center justify-center gap-3 mt-1">
              <span class="h-[2px] w-10 bg-[#00A3FF]/30"></span>
              <!-- Exotic drink icon -->
              <svg class="w-10 h-10 text-[#FF9800] animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 22H6" />
                <path d="M12 15v7" />
                <path d="M12 15L3 4h18z" />
                <path d="M8 10h8" />
                <line x1="15" y1="2" x2="11" y2="7" stroke="#00E676" stroke-width="2"/>
                <circle cx="17" cy="6" r="1" fill="#FF5E62" stroke="none" />
              </svg>
              <span class="h-[2px] w-10 bg-[#00A3FF]/30"></span>
            </div>
          </div>

          <!-- Date & Time (Highlighted box) -->
          <div class="my-6 py-5 px-6 bg-[#00A3FF]/10 border border-[#00A3FF]/20 rounded-[25px] text-center inline-block mx-auto max-w-[320px] w-full shadow-sm">
            <p class="font-sniglet text-[1.6em] text-[#C71D36] mb-1 leading-none text-center">Viernes 3 de Julio 2026</p>
            <p class="font-['Montserrat',sans-serif] text-[1.3em] text-[#034F3B] font-bold tracking-wide leading-none m-0 text-center">01:00 p.m.</p>
          </div>

          <!-- Location Info -->
          <div class="space-y-1 mt-0 w-full text-center flex flex-col items-center">
            <h3 
              class="rest text-[3rem] text-[#1E1A4D] leading-none mb-1 transition-all duration-[1400ms] delay-[300ms] ease-out transform text-center"
              :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'"
            >
              Villa Guadalupe
            </h3>
            <div class="flex items-start justify-center gap-2 max-w-[360px] mx-auto text-[#005c9e] text-center">
              <svg class="w-6 h-6 shrink-0 text-[#FF5E62] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <p class="font-['Quicksand',sans-serif] font-bold text-[0.95rem] leading-relaxed m-0 text-center">
                Presa de Monjas
              </p>
            </div>
          </div>

        <!-- Google Maps Link Button -->
        <div class="mt-8 w-full flex justify-center">
          <a 
            href="https://maps.app.goo.gl/rfL456eGEHWiz9UXA"
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2.5 w-full max-w-[280px] px-6 py-4 bg-[#388E3C] text-white font-sniglet text-xs uppercase tracking-[2px] rounded-full shadow-[0_5px_15px_rgba(56,142,60,0.35)] hover:shadow-[0_6px_20px_rgba(56,142,60,0.45)] hover:text-white transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 20.9l4.95-4.95a7 7 0 1 0-9.9 0l4.95 4.95z"></path>
              <circle cx="12" cy="11" r="2.5"></circle>
            </svg>
            Ir al mapa
          </a>
        </div>
      </div>
    </div>
  </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const sectionRef = ref(null);
const animateSection = ref(false);
let observer = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSection.value = true;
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
  animation: bob 4s ease-in-out infinite;
}

@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(8px, -8px) rotate(-3deg); }
}
.animate-float-slow {
  animation: floatSlow 6.5s ease-in-out infinite;
}
.rest {
  font-family: 'Carattere', cursive;
}
</style>
