<template>
  <section ref="sectionRef" class="relative bg-[url('/fotos/mari-fam.jpg')] bg-cover bg-fixed bg-[25%_center] bg-no-repeat text-center py-4 px-4 overflow-hidden h-screen h-[100dvh] flex flex-col justify-between items-center w-full" id="esperamos">
     <div class="absolute inset-0 bg-black/50"></div>
     
     <!-- Spacer to push content down slightly to balance footer -->
     <div class="h-2 md:h-8 w-full"></div>

     <div class="relative z-10 max-w-[650px] w-full mx-auto my-auto flex flex-col items-center px-2">
       <div class="bg-[#F0FDF4]/80 rounded-[30px] md:rounded-[40px] p-4 sm:p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-t-[6px] border-t-accent-gold transition-all duration-300 hover:scale-[1.01] pt-30 w-full">
         
         <!-- Icono de Fiesta (Botella y copa de mezcal) -->
         <div class="flex justify-center mb-3 md:mb-6">
           <div 
             class="w-16 h-16 md:w-20 md:h-20 bg-[#BFCFBB]/40 border border-accent-gold/20 rounded-full flex items-center justify-center text-[#A3044C] shadow-inner transition-all duration-[1400ms] ease-out transform"
             :class="animateSection ? 'scale-100 opacity-100 rotate-12' : 'scale-50 opacity-0 -rotate-45'"
           >
             <svg class="w-10 h-10 md:w-12 md:h-12 animate-pulse-slow text-[#A3044C]" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
               <!-- Mezcal Bottle (Left) -->
               <g id="mezcal-bottle">
                 <!-- Cork -->
                 <path d="M22 14 V9 H26 V14" fill="currentColor" fill-opacity="0.2" />
                 <!-- Neck -->
                 <path d="M21 14 H27" />
                 <path d="M22 14 V24" />
                 <path d="M26 14 V24" />
                 <path d="M20 24 H28" />
                 <!-- Shoulders and Body -->
                 <path d="M20 24 C17 26 17 28 17 31 V50 C17 52.5 19 54 24 54 C29 54 31 52.5 31 50 V31 C31 28 31 26 28 24" />
                 <!-- Bottle Base Liquid Fill -->
                 <path d="M17.2 44 C20 44.5 28 44.5 30.8 44 V50 C30.8 52 29 53.5 24 53.5 C19 53.5 17.2 52 17.2 50 Z" fill="currentColor" fill-opacity="0.1" />
                 <!-- Label -->
                 <rect x="19" y="30" width="10" height="11" rx="1" fill="currentColor" fill-opacity="0.15" />
                 <path d="M20 30 H28 V41 H20 Z" />
                 <!-- Minimalist Agave on Label -->
                 <path d="M24 39 V33 M22 38 C23 37 23 35 24 35 C25 35 25 37 26 38" stroke-width="1" />
               </g>

               <!-- Mezcal Glass / Vaso Veladora (Right) -->
               <g id="mezcal-glass">
                 <!-- Rim -->
                 <ellipse cx="44" cy="38" rx="7" ry="2" />
                 <!-- Body -->
                 <path d="M37 38 L39 52 C39 53 41 54 44 54 C47 54 49 53 49 52 L51 38" />
                 <!-- Ribbed details of Vaso Veladora -->
                 <path d="M40.5 39.5 L41.5 52" stroke-width="1" opacity="0.6" />
                 <path d="M44 40 L44 53" stroke-width="1" opacity="0.6" />
                 <path d="M47.5 39.5 L46.5 52" stroke-width="1" opacity="0.6" />
                 <!-- Liquid level -->
                 <path d="M37.5 42 Q 44 43 50.5 42" stroke-width="1.2" stroke-dasharray="1 1" />
                 <path d="M37.8 43 C37.8 43 41 44 44 44 C47 44 50.2 43 50.2 43 L48.8 52 C48.8 52.8 47 53.5 44 53.5 C41 53.5 39.2 52.8 39.2 52 Z" fill="currentColor" fill-opacity="0.1" />
               </g>

               <!-- Sparkles / Aroma / Elegance curves -->
               <path d="M48 28 Q 50 25 49 22" stroke-width="1" opacity="0.5" />
               <path d="M44 26 Q 45 23 44 20" stroke-width="1" opacity="0.5" />
               <circle cx="51" cy="18" r="1" fill="currentColor" />
               <circle cx="41" cy="22" r="0.8" fill="currentColor" />
             </svg>
           </div>
         </div>

         <!-- Frase Animada -->
         <h2 
           class="font-montecarlo text-[#344c3d] text-[3rem] sm:text-[3.8rem] md:text-[5.2rem] leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] transition-all duration-[1800ms] cubic-bezier(0.16, 1, 0.3, 1) transform"
           :class="animateSection ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-8'"
         >
           ¡Los esperamos!
         </h2>
         <h2 class="font-['Montserrat',sans-serif] text-[#738A6E] text-[0.9rem] sm:text-[1rem] font-bold text-gray-500 uppercase tracking-wider mb-1 md:mb-2">¡No faltes!</h2>
       </div>
     </div>
      <!-- Pie de página (Footer) -->
     <footer class="bg-[#0c183c]/80 relative z-10 text-white py-2 px-8 flex justify-center items-center text-[0.8rem] font-['Michroma',sans-serif] tracking-wider w-full">
       <p class="text-white text-center m-0 leading-tight">
         Elaborado por 
         <a href="https://innovanego.com/" target="_blank" class="font-bold text-[#FEF9C2] hover:underline transition-all duration-300">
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
  50% { transform: scale(1.08); opacity: 0.9; }
}
.animate-pulse-slow {
  animation: pulseSlow 3s infinite ease-in-out;
}
</style>
