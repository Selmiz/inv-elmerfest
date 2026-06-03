<template>
  <div class="flex flex-col w-full">
    <section ref="sectionRef" class="relative bg-[url('/fotos/mari-fam.jpg')] bg-cover bg-fixed bg-center bg-no-repeat text-center py-28 px-8 overflow-hidden min-h-[60vh] flex items-center justify-center" id="esperamos">
       <div class="absolute inset-0 bg-black/50"></div>
       
       <div class="relative z-10 max-w-[650px] w-full mx-auto">
         <div class="bg-[#F0FDF4]/80 backdrop-blur-md rounded-[40px] p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-t-[6px] border-t-accent-gold transition-all duration-300 hover:scale-[1.01]">
           
           <!-- Icono de Fiesta (Cervezas en Cheers) -->
           <div class="flex justify-center mb-6">
             <div 
               class="w-20 h-20 bg-[#BFCFBB]/40 border border-accent-gold/20 rounded-full flex items-center justify-center text-[#A3044C] shadow-inner transition-all duration-[1400ms] ease-out transform"
               :class="animateSection ? 'scale-100 opacity-100 rotate-12' : 'scale-50 opacity-0 -rotate-45'"
             >
               <svg class="w-10 h-10 animate-pulse-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                 <!-- Left Mug (tilted right) -->
                 <path d="M6 18l1.5-7h3.5l-1 7z" fill="currentColor" fill-opacity="0.1" />
                 <path d="M6 18l1.5-7h3.5l-1 7zm-1.5-2H3a1 1 0 01-1-1v-2a1 1 0 011-1h1.5" />
                 <!-- Foam Left -->
                 <path d="M7.5 11c-.5-1 1-2 2-1 .5-1 2 0 1.5 1" />

                 <!-- Right Mug (tilted left) -->
                 <path d="M18 18l-1.5-7h-3.5l1 7z" fill="currentColor" fill-opacity="0.1" />
                 <path d="M18 18h1.5a1 1 0 001-1v-2a1 1 0 00-1-1H18" />
                 <!-- Foam Right -->
                 <path d="M16.5 11c.5-1-1-2-2-1-.5-1-2 0-1.5 1" />

                 <!-- Cheers / Clink sparkles -->
                 <path d="M12 7V4M9.5 8L8 6.5M14.5 8l1.5-1.5" />
               </svg>
             </div>
           </div>

           <!-- Frase Animada -->
           <h2 
             class="font-montecarlo text-[#344c3d] text-[3.8rem] md:text-[5.2rem] leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] transition-all duration-[1800ms] cubic-bezier(0.16, 1, 0.3, 1) transform"
             :class="animateSection ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-8'"
           >
             ¡Los esperamos!
           </h2>
         </div>
       </div>
    </section>

    <!-- Pie de página (Footer) -->
    <footer class="bg-[#1C398E] text-white py-4 px-8 flex justify-center items-center text-[0.8rem] font-['Michroma',sans-serif] tracking-wider w-full">
      <p class="text-white text-center">
        Elaborado por 
        <a href="https://innovanego.com/" target="_blank" class="font-bold text-[#FEF9C2] hover:underline transition-all duration-300">
          INNOVANEGO
        </a>
      </p>
    </footer>
  </div>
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
