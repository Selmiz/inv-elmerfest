<template>
  <section ref="sectionRef" class="py-16 px-4 sm:px-6 md:py-[6rem] md:px-[2rem] bg-[url('/fotos/mari-rojo.jpg')] bg-cover bg-center bg-fixed bg-no-repeat text-center min-h-screen flex items-center justify-center relative" id="recepcion">
     <div class="absolute inset-0 bg-black/50"></div>

     <div class="max-w-[1050px] w-full mx-auto relative z-10 flex justify-center">
       
       <!-- Tarjeta de Detalles de la Celebración -->
       <div class="bg-[#F0FDF4]/75 backdrop-blur-sm p-6 sm:p-8 md:p-[3.5rem_2.5rem] rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-t-[6px] border-t-accent-gold transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between w-full max-w-[550px]" id="recepcion-info">
         <div class="flex-grow flex flex-col justify-center">
           
           <!-- Encabezado con Icono y Adornos -->
           <div class="mb-4">
             <h2 
               class="font-playfair titulo text-[#022F2E] text-[3.5rem] leading-tight transition-all duration-[1400ms] ease-out transform"
               :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'"
             >Celebración</h2>
             <div class="flex items-center justify-center gap-3 mt-2">
               <span class="h-[1px] w-8 bg-accent-gold/30"></span>
               <svg class="w-8 h-8 text-[#A3044C] animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                 <!-- Bottle -->
                 <path d="M8 3h2v5c0 2 2 3 2 5v8H6v-8c0-2 2-3 2-5V3z" />
                 <path d="M6 14h6" />
                 <path d="M6 18h6" />
                 
                 <!-- Glass -->
                 <path d="M13 11v4a3 3 0 0 0 6 0v-4z" />
                 <path d="M16 18v3" />
                 <path d="M14 21h4" />

                 <!-- Bubbles/Cheers -->
                 <circle cx="15" cy="8" r="0.5" fill="currentColor" />
                 <circle cx="17" cy="6" r="0.5" fill="currentColor" />
                 <circle cx="11" cy="6" r="0.5" fill="currentColor" />
               </svg>
               <span class="h-[1px] w-8 bg-accent-gold/30"></span>
             </div>
           </div>

           <!-- Fecha y Hora (Caja Destacada) -->
           <div class="my-6 py-4 px-6 bg-[#BFCFBB]/50 fecha-hora rounded-[20px] border border-accent-gold/20 inline-block mx-auto max-w-[280px] w-full shadow-sm">
             <p class="font-['Montserrat',sans-serif] text-[1.7em] text-[#441306] font-semibold drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] mb-1 leading-none">11 de Julio 2026</p>
             <p class="font-['Montserrat',sans-serif] text-[1.5em] text-[#7B3306] tracking-wide leading-none m-0">02:00 p.m.</p>
           </div>

           <!-- Datos del Lugar y Dirección -->
           <div class="space-y-4 mt-2">
             <h3 
               class="font-montecarlo rancho text-[3.5rem] md:text-[3.8rem] text-[#344c3d] leading-none mb-1 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-all duration-[1400ms] delay-[300ms] ease-out transform"
               :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'"
             >
               Rancho familiar</h3>
             <div class="flex items-start justify-center gap-2.5 max-w-[340px] mx-auto text-[#1E1A4D]">
               <svg class="w-5 h-5 shrink-0 text-[#A3044C] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
               </svg>
               <p class="font-['Quicksand',sans-serif] font-semibold text-[1rem] leading-relaxed m-0 text-center">
                 Colonia La Labor del Rosario
               </p>
             </div>
           </div>

         </div>

         <!-- Botón Premium de Ir al Mapa -->
         <div class="mt-8">
           <a 
             href="https://www.google.com/maps?q=16.3485599,-96.6149554" 
             target="_blank" 
             rel="noopener noreferrer"
             class="inline-flex items-center justify-center gap-2.5 w-full max-w-[260px] px-6 py-3.5 bg-[#A3044C] text-white font-sniglet text-xs uppercase tracking-[2px] rounded-full shadow-[0_4px_15px_rgba(163,4,76,0.3)] hover:shadow-[0_6px_20px_rgba(163,4,76,0.4)] hover:text-white transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
           >
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
             </svg>
             Ir al mapa
           </a>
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
  .font-parisienne {
    font-family: 'Carattere', cursive;
  }
  .titulo {
    font-family: 'Rouge Script', cursive;
  }
</style>
