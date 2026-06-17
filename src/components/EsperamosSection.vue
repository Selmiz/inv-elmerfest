<template>
  <section ref="sectionRef" class="relative text-center py-6 px-4 overflow-hidden h-screen h-[100dvh] flex flex-col justify-between items-center w-full select-none [clip-path:inset(0)]" id="esperamos">
    
     <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <source srcset="/fotos/fondo/tesperamos.webp" type="image/webp">
        <img src="/fotos/fondo/tesperamos.png" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>

     <div class="relative z-10 max-w-[620px] w-full mx-auto my-auto flex flex-col items-center px-2">
       <div class="bg-white/80 backdrop-blur-md rounded-[40px] p-6 sm:p-10 md:p-12 shadow-[0_20px_45px_rgba(0,92,158,0.2)] border-t-[8px] border-t-[#FF5E62] transition-all duration-300 hover:scale-[1.01] w-full">
         
         <!-- Icono de Fiesta (Cóctel Exótico y Sandía en SVG) -->
         <div class="flex justify-center mb-6">
           <div 
             class="w-20 h-20 bg-[#00A3FF]/10 border border-[#00A3FF]/20 rounded-full flex items-center justify-center text-[#FF5E62] shadow-inner transition-all duration-[1400ms] ease-out transform"
             :class="animateSection ? 'scale-100 opacity-100 rotate-12' : 'scale-50 opacity-0 -rotate-45'"
           >
             <svg class="w-12 h-12 animate-pulse-slow text-[#FF5E62]" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
               <!-- Tropical Drink -->
               <g id="tropical-drink">
                 <!-- Glass body -->
                 <path d="M 12 18 L 30 18 Q 33 30 33 38 Q 33 50 21 54 Q 9 50 9 38 Q 9 30 12 18 Z" fill="currentColor" fill-opacity="0.15"/>
                 <path d="M 12 18 L 30 18 Q 33 30 33 38 Q 33 50 21 54 Q 9 50 9 38 Q 9 30 12 18 Z" stroke="#FF5E62"/>
                 <!-- Stem and base -->
                 <path d="M 21 54 L 21 60 L 16 60 L 16 62 L 26 62 L 26 60 L 21 60 Z" stroke="#FF5E62"/>
                 <!-- Straw -->
                 <line x1="23" y1="42" x2="35" y2="4" stroke="#00E676" stroke-width="2.5"/>
                 <!-- Umbrella -->
                 <path d="M 28 12 L 40 2 L 48 15 Z" fill="#00D1FF" fill-opacity="0.8" stroke="#00A3FF"/>
               </g>

               <!-- Watermelon slice -->
               <g id="watermelon-slice" transform="translate(18, 12) rotate(15)">
                 <path d="M 6 36 A 16 16 0 0 0 38 36 Z" fill="#2E7D32" stroke="#2E7D32"/>
                 <path d="M 8 36 A 14 14 0 0 0 36 36 Z" fill="#FFFFFF"/>
                 <path d="M 10 36 A 12 12 0 0 0 34 36 Z" fill="#FF5E62" stroke="#FF5E62"/>
                 <!-- Seeds -->
                 <circle cx="16" cy="30" r="0.8" fill="#212121"/>
                 <circle cx="22" cy="33" r="0.8" fill="#212121"/>
                 <circle cx="28" cy="30" r="0.8" fill="#212121"/>
               </g>
             </svg>
           </div>
         </div>

         <!-- Final Wording -->
         <h2 
           class="font-lobster text-[#FE9A37] text-[2.8rem] sm:text-[3.5rem] md:text-[4.2rem] leading-none mb-3 transition-all duration-[1800ms] cubic-bezier(0.16, 1, 0.3, 1) transform"
           :class="animateSection ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-8'"
         >
           ¡Los esperamos!
         </h2>
         <h3 class="font-sniglet text-[#FF5E62] text-[0.95rem] sm:text-[1.1rem] uppercase tracking-[3px] mb-2">¡Trae muchas ganas de Divertirte!</h3>
         <p class="font-['Quicksand',sans-serif] font-bold text-[#005c9e] text-[11px] uppercase tracking-[2px] m-0">Habrá juegos, concursos y mucho más! 💦🕺</p>
       </div>
     </div>

     <!-- Footer -->
     <footer class="bg-[#004f80]/80 relative z-10 text-white py-3 px-8 flex justify-center items-center text-[0.75rem] font-['Quicksand',sans-serif] font-bold tracking-wider w-full rounded-t-3xl border-t border-white/10">
       <p class="text-white text-center m-0 leading-tight">
         Elaborado por 
         <a href="https://innovanego.com/" target="_blank" class="font-bold text-[#FFE894] hover:underline transition-all duration-300 ml-1">
           INNOVANEGO
         </a>
       </p>
     </footer>
     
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
    threshold: 0.2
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
@keyframes pulseSlow {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.06); opacity: 0.9; }
}
.animate-pulse-slow {
  animation: pulseSlow 3s infinite ease-in-out;
}
</style>
