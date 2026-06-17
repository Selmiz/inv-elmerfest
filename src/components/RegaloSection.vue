<template>
  <section ref="sectionRef" class="py-20 px-6 text-center min-h-screen flex items-center justify-center relative overflow-hidden select-none [clip-path:inset(0)]" id="regalo">
    
    <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <source srcset="/fotos/fondo/regalo.webp" type="image/webp">
        <img src="/fotos/fondo/regalo.png" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>
    
    <div 
      class="relative z-10 max-w-[850px] mx-auto px-2 w-full transition-all duration-[1200ms] ease-out transform"
      :class="animateSection ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'"
    >
      <div class="bg-white/60 backdrop-blur-md rounded-[50px] p-6 sm:p-10 md:p-12 border-4 border-white/60 shadow-[0_20px_50px_rgba(0,92,158,0.15)]">
        
        <!-- Section Header -->
        <div class="mb-8 flex flex-col items-center">
          <span class="text-4xl icon-sobre block mb-2">💵</span>
          <h2 class="font-lobster text-[#F54927] text-[3rem] sm:text-[3.8rem] leading-none mb-2 transition-all duration-[1400ms] ease-out transform"
              :class="animateSection ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'">Regalo</h2>
          <p class="font-sniglet text-gray-500 text-sm max-w-[380px] leading-none mx-auto">
            Su presencia en esta celebración es, sin duda, el mejor regalo que podemos recibir.
          </p>
        </div>

        <div class="flex flex-col md:flex-row gap-5 justify-center items-center w-full mb-8">
          
          <!-- Card 1: Lluvia de Sobres -->
          <div class="bg-white/95 p-6 sm:p-8 border-2 border-[#FFE894] border-t-[8px] border-t-[#FFE894] rounded-[40px] shadow-[0_10px_25px_rgba(0,0,0,0.05)] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-center items-center text-center w-full md:w-[360px] md:h-[380px] md:flex-none">
            <div class="flex flex-col items-center w-full">
              <!-- Envelope / Lifesaver Icon -->
              <div class="w-16 h-16 bg-[#FF5E62]/10 border border-[#FF5E62]/30 rounded-full flex items-center justify-center mb-4 text-[#FF5E62]">
                 <span class="text-3xl icon-dinero block mb-2">✉️</span>
              </div>
              
              <h3 class="font-lobster efect text-[#C6185C] text-[2rem] sm:text-[2.2rem] leading-none mb-3">Efectivo</h3>
              
             
              
              <p class="font-sniglet text-[0.88rem] text-[#312C85] leading-relaxed">
                No obstante, debido a que próximamente emprenderemos un viaje y nos resulta complicado trasladar obsequios materiales, sugerimos un <b> regalo en efectivo </b>en sobre aunque lo más importante es que festejes conmigo, me hará muy feliz verte ahí.
              </p>
            </div>
          </div>
        </div>
        
        <!-- Thanks footer -->
        <div class="p-3 bg-[#00A3FF]/10 border border-[#00A3FF]/20 rounded-[25px] max-w-[500px] mx-auto mt-6">
          <p class="font-lobster text-[#034F3B] text-[1.8rem] sm:text-[2.2rem] leading-none m-0">
            ¡Muchas gracias!
          </p>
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

const copiedCLABE = ref(false);
const copiedName = ref(false);

const nameText = 'Maria Isabel Casas Valencia';
const clabeText = '012180015736301219';

const copyTextToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
  } else {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
};

const copyName = async () => {
  try {
    await copyTextToClipboard(nameText);
    copiedName.value = true;
    setTimeout(() => {
      copiedName.value = false;
    }, 2000);
  } catch (err) {
    console.error('Error al copiar el nombre:', err);
  }
};

const copyCLABE = async () => {
  try {
    await copyTextToClipboard(clabeText);
    copiedCLABE.value = true;
    setTimeout(() => {
      copiedCLABE.value = false;
    }, 2000);
  } catch (err) {
    console.error('Error al copiar la CLABE:', err);
  }
};
</script>

<style scoped>
@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(10px, -10px) rotate(-4deg); }
}
.animate-float-slow {
  animation: floatSlow 6.5s ease-in-out infinite;
}
.efect {
  font-family: 'Carattere', cursive;
}
</style>
