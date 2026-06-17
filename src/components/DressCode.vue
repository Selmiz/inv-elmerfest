<template>
  <section ref="sectionRef" class="py-16 px-6 text-center relative min-h-screen flex flex-col items-center justify-center w-full overflow-hidden select-none [clip-path:inset(0)]" id="vestimenta">
    
    <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <source srcset="/fotos/fondo/dress.webp" type="image/webp">
        <img src="/fotos/fondo/dress.png" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>
    
    <!-- Decorative Pool Elements in Background -->
    <!-- Floating Beach Ball -->
    <svg class="w-16 h-16 absolute left-[6%] top-[12%] opacity-15 animate-bob rotate-12 z-0" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="48" fill="#FFF"/>
      <path d="M50 50 L 15 20 A 48 48 0 0 1 50 2 Z" fill="#FF5E62"/>
      <path d="M50 50 L 50 2 A 48 48 0 0 1 85 20 Z" fill="#FFD25E"/>
      <path d="M50 50 L 85 20 A 48 48 0 0 1 98 50 Z" fill="#00A3FF"/>
      <circle cx="50" cy="50" r="8" fill="#FFFFFF"/>
    </svg>

    <!-- Floating Pineapple -->
    <svg class="w-12 h-18 absolute right-[8%] bottom-[12%] opacity-15 animate-float-slow rotate-[-15deg] z-0" viewBox="0 0 40 60">
      <ellipse cx="20" cy="38" rx="15" ry="18" fill="#FFD25E"/>
      <path d="M 20 22 C 16 14, 18 2, 20 2 C 22 2, 24 14, 20 22 Z" fill="#4CAF50"/>
      <path d="M 20 22 C 12 16, 10 6, 12 6 C 14 6, 17 18, 20 22 Z" fill="#388E3C"/>
    </svg>

    <!-- Floating Sunglasses -->
    <svg class="w-14 h-8 absolute left-[10%] bottom-[20%] opacity-15 animate-float-slow rotate-[10deg] z-0" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="5" width="22" height="18" rx="9" stroke="#FF5E62" stroke-width="3.5" fill="rgba(0,0,0,0.1)"/>
      <rect x="33" y="5" width="22" height="18" rx="9" stroke="#FF5E62" stroke-width="3.5" fill="rgba(0,0,0,0.1)"/>
      <path d="M27 12 C29 10, 31 10, 33 12" stroke="#FF5E62" stroke-width="3.5" stroke-linecap="round"/>
    </svg>

    <div class="max-w-[1050px] w-full mx-auto relative z-10 flex flex-col items-center px-2">
      
      <!-- Card Container -->
      <div class="bg-white/75 backdrop-blur-md p-6 sm:p-10 md:p-[3.5rem_2.5rem] rounded-[45px] shadow-[0_20px_45px_rgba(0,92,158,0.15)] border-t-[8px] border-t-[#FDC745] transition-all duration-500 w-full max-w-[540px] transform"
        :class="animateSection ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'">
        <!-- Title -->
        <h2 class="font-lobster text-[#E61876] text-[2.8rem] sm:text-[3.5rem] leading-none mb-1">
          Código de Vestimenta
        </h2>
        
        <div class="flex items-center justify-center gap-3 mt-1 mb-4">
          <span class="h-[2px] w-10 bg-[#FF5E62]/30"></span>
          <span class="text-xl">🩳👗👙</span>
          <span class="h-[2px] w-10 bg-[#FF5E62]/30"></span>
        </div>

        <p class="font-sniglet text-[1.4em] sm:text-[1.7em] text-[#F54927] font-semibold mb-6 leading-none">
          CASUAL
        </p>

        <!-- Clothes/Icons container -->
        <div class="grid grid-cols-3 gap-3 sm:gap-6 my-6 max-w-[420px] mx-auto">
          <!-- Item 1: Swimwear Shorts -->
          <div class="flex flex-col items-center p-3 bg-[#00E676]/10 border border-[#00E676]/20 rounded-[20px] shadow-sm transform hover:scale-105 transition-transform duration-300">
            <svg class="w-12 h-12 text-[#4CAF50] drop-shadow-sm mb-2" viewBox="0 0 60 60">
              <path d="M 10 12 L 50 12 C 51 22, 51 32, 52 42 L 32 42 L 30 24 L 28 42 L 8 42 C 9 32, 9 22, 10 12 Z" fill="#00E676"/>
              <rect x="10" y="12" width="40" height="5" fill="#00C853" rx="1"/>
              <path d="M 27 15 Q 26 22 22 22 M 33 15 Q 34 22 38 22" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            </svg>
            <span class="font-['Quicksand',sans-serif] font-bold text-xs text-[#005c9e] uppercase">Bermudas</span>
          </div>

          <!-- Item 2: Bikini / Swimsuit -->
          <div class="flex flex-col items-center p-3 bg-[#FF5E62]/10 border border-[#FF5E62]/20 rounded-[20px] shadow-sm transform hover:scale-105 transition-transform duration-300">
            <div class="flex flex-col gap-1 w-12 h-12 items-center justify-center mb-2">
              <!-- Top -->
              <svg class="w-10 h-6" viewBox="0 0 60 30">
                <path d="M 12 18 C 12 6, 25 6, 25 18 C 25 24, 12 24, 12 18 Z" fill="#FF5E62"/>
                <path d="M 35 18 C 35 6, 48 6, 48 18 C 48 24, 35 24, 35 18 Z" fill="#FF5E62"/>
                <path d="M 5 18 L 12 18 M 25 18 L 35 18 M 48 18 L 55 18" stroke="#005c9e" stroke-width="2"/>
              </svg>
              <!-- Bottom -->
              <svg class="w-10 h-6" viewBox="0 0 60 30">
                <path d="M 10 5 L 50 5 C 44 15, 38 25, 30 25 C 22 25, 16 15, 10 5 Z" fill="#FF5E62"/>
              </svg>
            </div>
            <span class="font-['Quicksand',sans-serif] font-bold text-xs text-[#005c9e] uppercase text-center leading-none">Bañadores</span>
          </div>

          <!-- Item 3: Sandals / Chanclas -->
          <div class="flex flex-col items-center p-3 bg-[#00D1FF]/10 border border-[#00D1FF]/20 rounded-[20px] shadow-sm transform hover:scale-105 transition-transform duration-300">
            <div class="flex gap-1.5 justify-center h-12 items-center mb-2">
              <svg class="w-4 h-9 drop-shadow-sm" viewBox="0 0 40 80">
                <path d="M 8 40 C 4 25, 10 4, 20 4 C 30 4, 36 25, 32 40 C 30 50, 32 60, 30 74 C 28 78, 12 78, 10 74 C 8 60, 10 50, 8 40 Z" fill="#00D1FF"/>
                <path d="M 20 20 L 8 35 M 20 20 L 32 35" stroke="#FFF" stroke-width="4.5" stroke-linecap="round"/>
              </svg>
              <svg class="w-4 h-9 drop-shadow-sm rotate-[8deg]" viewBox="0 0 40 80">
                <path d="M 8 40 C 4 25, 8 20, 10 14 C 12 4, 28 4, 32 25 C 36 40, 32 50, 32 60 C 32 74, 28 78, 10 78 C 8 74, 10 60, 8 40 Z" fill="#00D1FF"/>
                <path d="M 20 20 L 8 35 M 20 20 L 32 35" stroke="#FFF" stroke-width="4.5" stroke-linecap="round"/>
              </svg>
            </div>
            <span class="font-['Quicksand',sans-serif] font-bold text-xs text-[#005c9e] uppercase">Sandalias</span>
          </div>
        </div>

        <div class="h-[1px] w-20 bg-gray-200 mx-auto my-6"></div>

        <div class="space-y-4 max-w-[380px] mx-auto text-left font-['Quicksand',sans-serif] font-bold text-[#005c9e] text-[0.95rem]">
          <div class="flex items-center gap-3">
            <span class="text-xl">😎</span>
            <p class="m-0 leading-snug">No olvides traer tus lentes de sol y bloqueador.</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xl">🧴</span>
            <p class="m-0 leading-snug">¡Traje de baño opcional! Trae toalla y tu mejor actitud.</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xl">💦</span>
            <p class="m-0 leading-snug">Listo para darnos un chapuzón y pasarla increíble.</p>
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
</style>
