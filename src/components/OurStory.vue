<template>
  <section id="agradecimiento" ref="sectionRef" class="relative bg-[url('/fotos/fondo/agradecimiento-mv.png')] md:bg-[url('/fotos/fondo/agradecimiento.png')] bg-fixed bg-cover bg-center text-center py-12 px-4 sm:px-6 md:px-8 overflow-hidden min-h-[100dvh] flex items-center justify-center">
    <!-- Overlay para mejorar legibilidad si es necesario -->
    <div class="absolute inset-0 bg-black/0"></div>
    
    <div class="relative z-10 max-w-[650px] w-full mx-auto fade-in">  
      <!-- Tarjeta de Texto Centrada -->
      <div class="bg-white/90 backdrop-blur-md border border-white/30 rounded-t-[80px] sm:rounded-t-[120px] md:rounded-t-[100px] rounded-b-[20px] md:rounded-b-[100px] py-5 px-5 sm:p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-left mx-auto ">
        <div class="text-center">
          <h3 class="font-['Montserrat',sans-serif] titulo text-[#032E15] text-[1.5rem] md:text-[1.6rem] mb-4 pb-2 inline-flex flex-wrap justify-center leading-none">
            <span 
              v-for="(word, wIndex) in titleWords" 
              :key="wIndex" 
              class="inline-block whitespace-nowrap mx-[0.05em]"
            >
              <span 
                v-for="charObj in word" 
                :key="charObj.index" 
                class="inline-block transition-all duration-700 ease-out transform"
                :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'"
                :style="{ transitionDelay: `${charObj.index * 45}ms` }"
              >{{ charObj.char }}</span>
            </span>
          </h3>
          <hr class="border-accent-gold/20">
        </div>
        <div class="space-y-6">
          <p class="font-playfair texto-agradecimiento text-[#3E2723] leading-relaxed text-[1.1rem] sm:text-[1.35rem] md:text-[1.2rem] text-justify">
           Hoy culmino una etapa muy importante en mi vida, y no podría hacerlo sin mirar atrás y agradecer profundamente a quienes han sido mi mayor apoyo en este camino.<br>
          A <b>mis Padres</b>, gracias por su amor infinito, por cada sacrificio, Su esfuerzo, sus consejos han sido la base que me permitió llegar hasta aquí. Este logro también es suyo.<br>
          A <b>mi Pareja</b>, gracias por estar a mi lado en cada momento. Fuiste mi impulso en los días difíciles y mi alegría en cada pequeño avance. Compartir este logro contigo lo hace aún más especial.<br>
          Hoy celebro este sueño cumplido, pero sobre todo celebro tenerlos en mi vida. Gracias por nunca soltar mi mano.
          </p>
          
          <div class="text-center mt-6">
            <b>
              <span class="font-parisienne saludo inline-flex flex-wrap justify-center text-[1.7rem] leading-none text-[#032E15]">
                <span 
                  v-for="(word, wIndex) in saludoWords" 
                  :key="wIndex" 
                  class="inline-block whitespace-nowrap mx-[0.1em]"
                >
                  <span 
                    v-for="charObj in word" 
                    :key="charObj.index" 
                    class="inline-block transition-all duration-700 ease-out transform"
                    :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'"
                    :style="{ transitionDelay: `${(charObj.index * 35) + 750}ms` }"
                  >{{ charObj.char }}</span>
                </span>
              </span>
            </b>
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

const titleText = "Agradecimiento";
const saludoText = "Con todo mi amor y gratitud.";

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
const saludoWords = getWordsWithAbsoluteIndices(saludoText);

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
