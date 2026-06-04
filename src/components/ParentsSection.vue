<template>
  <section id="padres" ref="sectionRef" class="relative bg-[url('/fotos/padres.jpg')] bg-cover bg-fixed bg-center bg-no-repeat text-center py-24 px-8 overflow-hidden aspect-[1536/2752] md:aspect-[2752/1536] flex items-center justify-center">
     <div class="absolute inset-0 bg-black/50"></div>
     
     <div class="relative z-10 max-w-[900px] mx-auto fade-in">
       <div class="bg-[#F0FDF4]/80 backdrop-blur-sm rounded-[30px] p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
         <h2 
           class="font-playfair titulo text-[#022F2E] text-[2.5rem] mb-6 leading-tight transition-all duration-[1200ms] ease-out transform"
           :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'"
         >
           Mis Queridos Padres
         </h2>
          <p class="font-['Quicksand',sans-serif] text-[#460809] text-[1.1rem] md:text-[1.5rem] leading-tight max-w-[600px] mx-auto">
           Con profundo amor presento a quienes han sido el pilar de mi vida, mis guías y mi mayor inspiración.
         </p>
         <!-- Padres de la Graduada -->
         <div class="leading-normal text-center">
           <p 
             class="font-montecarlo text-[#9F0712] text-center text-[3rem] md:text-[3.5rem] leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] transition-all duration-[1400ms] delay-[200ms] ease-out transform"
             :class="animateSection ? 'scale-100 opacity-100' : 'scale-[0.85] opacity-0'"
           >Sr. Arturo Casas Rojas</p>
           <p 
             class="font-montecarlo text-[#9F0712] text-[2rem] md:text-[2rem] leading-tight m0.8 drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] transition-all duration-[1400ms] delay-[400ms] ease-out transform"
             :class="animateSection ? 'scale-100 opacity-100' : 'scale-[0.85] opacity-0'"
           >Y</p>
           <p 
             class="font-montecarlo text-[#9F0712] text-[3rem] md:text-[3.5rem] leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] transition-all duration-[1400ms] delay-[600ms] ease-out transform"
             :class="animateSection ? 'scale-100 opacity-100' : 'scale-[0.85] opacity-0'"
           >Sra. Isabel Valencia Rios</p>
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
