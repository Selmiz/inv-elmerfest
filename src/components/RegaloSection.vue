<template>
  <section class="py-4 px-2 md:py-[2rem] md:px-[2rem] text-center min-h-screen flex items-center justify-center relative overflow-hidden" id="regalo">
    <!-- Fondo adaptivo -->
    <div class="absolute inset-0 bg-[url('/fotos/fondo/regalo2.png')] md:bg-[url('/fotos/fondo/regalo.png')] bg-cover bg-center bg-no-repeat"></div>
    
    <div class="relative z-10 max-w-[800px] mx-auto fade-in">
      <div class="bg-transparent backdrop-blur-md rounded-[30px] p-2 md:p-8">
        <div class="flex-1 p-6 border mb-2 border-accent-gold/20 rounded-2xl bg-white/80">
          <h2 class="font-accent text-[#034F3B] text-[2.3rem] md:text-[3rem] mb-6 leading-none">Regalos</h2>
           <p class="font-['Basic',sans-serif] subtit text-[#372AAC] text-[1.1rem] md:text-[1.3rem] leading-relaxed mb-2 text-justify">
            Tu compañía en este día tan especial es lo más importante para nosotros. Pero si deseas tener un detalle con nosotros, una aportación para nuestra luna de miel será muy apreciada.
          </p>
        </div>
        <div class="mb-8">       
          <div class="flex flex-col md:flex-row gap-3 md:gap-6 justify-center items-stretch">
            <!-- Opción 1: Dinero en efectivo -->
            <div class="flex-1 urna p-6 md:p-8 border border-accent-gold/20 rounded-2xl bg-white/90 flex flex-col justify-center">
              <h3 class="font-['Cinzel',serif] text-[#A3044C] text-[1.2rem] mb-3">Urna en sobres</h3>
              <p class="font-['Montserrat',sans-serif] text-[1rem] text-[#1E1A4D] leading-tight">
                En recepción tendremos una urna para que puedan depositar sus sobres.
              </p>
            </div>

            <!-- Opción 2: Transferencia -->
            <div class="flex-1 trans p-6 md:p-8 border border-accent-gold/20 rounded-2xl bg-white/90 relative flex flex-col justify-center">
              <h3 class="font-['Cinzel',serif] text-[#A3044C] text-[1.2rem] mb-3">Transferencia</h3>
              <div class="font-['Montserrat',sans-serif] text-[1rem] text-[#1E1A4D] leading-tight space-y-2">
                <div class="flex items-center justify-between group">
                  <span>BANCO: Santander</span>
                </div>
                <div class="flex items-center justify-between group cursor-pointer hover:text-accent-gold transition-colors" @click="copyToClipboard('014610566866912304', 'CLABE')">
                  <span class="text-left">CLABE: 014610566866912304</span>
                  <svg class="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-6a2 2 0 00-2 2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10"></path></svg>
                </div>
                <div class="flex items-center justify-between group cursor-pointer hover:text-accent-gold transition-colors" @click="copyToClipboard('56-68669123-0', 'Cuenta')">
                  <span class="text-left">Cuenta: 56-68669123-0</span>
                  <svg class="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-6a2 2 0 00-2 2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10"></path></svg>
                </div>
                <div class="flex items-center justify-between group cursor-pointer hover:text-accent-gold transition-colors" @click="copyToClipboard('Miky Jimmy Nava Avalos', 'Nombre')">
                  <span class="text-left">NOMBRE: Miky Jimmy Nava Avalos</span>
                  <svg class="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-6a2 2 0 00-2 2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10"></path></svg>
                </div>
              </div>
              
              <!-- Feedback Notification -->
              <transition name="fade">
                <div v-if="copyStatus" class="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#372AAC] text-white text-[0.8rem] px-4 py-2 rounded-full shadow-lg z-20 whitespace-nowrap">
                  {{ copyStatus }} copiado
                </div>
              </transition>
            </div>
          </div>
          <div class="flex-1 p-2 border border-accent-gold/20 rounded-2xl bg-white/90">
            <p class="font-accent text-[#E61876] text-[1.8rem] leading-0.5 md:text-[2.5rem]">¡Gracias por ser parte de nuestra historia!</p>
          </div>
        </div>
        
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const copyStatus = ref('');

const copyToClipboard = async (text, label) => {
  try {
    // Attempt standard modern way
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // Fallback for non-secure contexts or older mobile browsers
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
    
    copyStatus.value = label;
    setTimeout(() => {
      copyStatus.value = '';
    }, 2000);
  } catch (err) {
    console.error('Error al copiar:', err);
  }
};
</script>

<style scoped>
.btn {
  @apply inline-block px-8 py-3 text-sm uppercase tracking-widest text-white rounded cursor-pointer transition-all duration-300;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translate(-50%, 10px);
}
</style>
