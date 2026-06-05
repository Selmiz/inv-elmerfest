<template>
  <section class="py-4 px-2 md:py-[2rem] md:px-[2rem] text-center min-h-screen flex items-center justify-center relative overflow-hidden" id="regalo">
    
    <!-- Fondo adaptivo -->
    <div class="absolute inset-0 bg-[url('/fotos/fondo/regalo-mv.png')] md:bg-[url('/fotos/fondo/regalo.png')] bg-cover bg-center bg-no-repeat"></div>
    <div class="absolute inset-0 bg-black/30"></div>
    <div class="relative z-10 max-w-[800px] mx-auto fade-in">
      <div class="bg-transparent backdrop-blur-md rounded-[30px] p-2 md:p-8">
        
        <div class="mb-4">       
          <div class="flex flex-col md:flex-row gap-3 md:gap-4 justify-center items-center w-full mb-4">
              <!-- Opción 1: Lluvia de Sobres -->
              <div class="bg-white/80 backdrop-blur-sm p-2 md:p-8 border border-white/40 border-t-[6px] border-t-accent-gold rounded-[30px] shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-center items-center text-center w-full md:w-[360px] md:h-[360px] md:aspect-square md:flex-none">
                <div class="flex flex-col items-center w-full">
                  <!-- Icono de Sobre / Urna -->
                  <div class="w-14 h-14 bg-[#FADBD8]/40 border border-accent-gold/30 rounded-full flex items-center justify-center mb-3 text-[#A3044C]">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 8h8a1 1 0 011 1v4a1 1 0 01-1 1H8a1 1 0 01-1-1V9a1 1 0 011-1zM7.5 9.5L12 12l4.5-2.5M12 2v3m0 0l-2-1m2 1l2-1"></path>
                    </svg>
                  </div>
                  
                  <h3 class="font-rouge-script text-[#344C3D] text-[2.3rem] md:text-[2.6rem] leading-none mb-1">Lluvia de Sobres</h3>
                  
                  <div class="flex items-center justify-center gap-1.5 mb-3">
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                    <span class="text-xs text-accent-gold-dark font-['Montserrat',sans-serif] uppercase tracking-[1px]">En la fiesta</span>
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                  </div>
                  
                  <p class="font-['Quicksand',sans-serif] text-[0.85rem] md:text-[0.9rem] text-[#460809] leading-relaxed">
                   El mejor regalo es compartir este momento con ustedes. Pero si desean obsequiarme algo más, un aporte en efectivo en sobre será recibido con mucho cariño.
                  </p>
                </div>
              </div>
              
              <!-- Opción 2: Transferencia -->
              <div class="bg-white/80 backdrop-blur-sm p-3 md:py-6 md:px-8 border border-white/40 border-t-[6px] border-t-accent-gold rounded-[30px] shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between items-center text-center relative w-full md:w-[360px] md:h-[360px] md:aspect-square md:flex-none">
                <div class="flex flex-col items-center w-full h-full justify-between">
                  <div class="flex flex-col items-center w-full">
                    <!-- Icono de Transferencia -->
                    <div class="w-12 h-12 md:w-14 md:h-14 bg-[#FADBD8]/40 border border-accent-gold/30 rounded-full flex items-center justify-center mb-2 text-[#A3044C]">
                      <svg class="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                      </svg>
                    </div>
                    
                    <h3 class="font-rouge-script text-[#344C3D] text-[2.2rem] md:text-[2.5rem] leading-none mb-1">Transferencia</h3>
                    <div class="flex items-center justify-center gap-1.5 mb-2">
                      <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                      <span class="text-xs text-accent-gold-dark font-['Montserrat',sans-serif] uppercase tracking-[1px]">Regalo Digital</span>
                      <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                    </div>
                    
                    <p class="font-['Quicksand',sans-serif] text-[0.85rem] md:text-[0.85rem] text-[#460809] leading-tight mb-3">
                      Opcionalmente, cualquier detalle de corazon será sinceramente apreciada.
                    </p>
                  </div>

                  <!-- Datos Bancarios & CoDi QR -->
                  <div class="w-full flex flex-col justify-center items-center gap-2">
                    <p class="text-[0.62rem] md:text-[0.68rem] text-[#344C3D]/80 font-['Quicksand',sans-serif] font-semibold italic max-w-[280px] leading-tight text-center">
                      Concepto: agregar de parte de quien envía.<br>Beneficiario y CLABE se pueden copiar en el icono.
                    </p>
                    <div class="w-full flex flex-col md:flex-row justify-center items-center md:items-start gap-4">
                      <!-- Datos Bancarios -->
                      <div class="bg-gray-50/90 border border-gray-200/50 rounded-2xl p-2.5 w-full max-w-[280px] md:max-w-[170px] text-left font-['Quicksand',sans-serif] shadow-sm flex-none">
                      <div class="mb-1">
                        <span class="block text-[0.5rem] leading-[.65rem] font-bold text-gray-400 uppercase tracking-wider">Banco</span>
                        <span class="text-[0.65rem] font-semibold text-[#1E1A4D] leading-tight">BBVA</span>
                      </div>
                      <div class="mb-1">
                        <span class="block text-[0.5rem] leading-[.65rem] font-bold text-gray-400 uppercase tracking-wider">Beneficiario</span>
                        <div class="flex items-center justify-between gap-1 mt-0.5">
                          <span class="text-[0.65rem] font-semibold text-[#1E1A4D] leading-tight select-all">Maria Isabel Casas Valencia</span>
                          <button 
                            @click="copyName" 
                            class="p-1 bg-[#344C3D]/10 hover:bg-[#344C3D]/20 text-[#344C3D] rounded transition-colors duration-200 flex-none"
                            title="Copiar Nombre"
                          >
                            <svg v-if="!copiedName" class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                            </svg>
                            <svg v-else class="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div class="relative">
                        <span class="block text-[0.5rem] font-bold text-gray-400 uppercase tracking-wider">CLABE</span>
                        <div class="flex items-center justify-between gap-1 mt-0.5">
                          <span class="text-[0.65rem] font-mono font-semibold text-[#1E1A4D] select-all">012180015736301219</span>
                          <button 
                            @click="copyCLABE" 
                            class="p-1 bg-[#344C3D]/10 hover:bg-[#344C3D]/20 text-[#344C3D] rounded transition-colors duration-200"
                            title="Copiar CLABE"
                          >
                            <svg v-if="!copied" class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                            </svg>
                            <svg v-else class="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Mensaje de agradecimiento -->
          <div class="p-2 bg-white/80 backdrop-blur-sm border border-accent-gold/20 rounded-[20px] shadow-sm max-w-[500px] mx-auto">
            <p class="font-accent text-[#A3044C] text-[1.8rem] md:text-[2.5rem] leading-none m-0">¡Gracias por su obsequio!</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const copied = ref(false);
const copiedName = ref(false);
const qrLoadError = ref(false);

const copyName = async () => {
  try {
    const nameText = 'Maria Isabel Casas Valencia';
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(nameText);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = nameText;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    copiedName.value = true;
    setTimeout(() => {
      copiedName.value = false;
    }, 2000);
  } catch (err) {
    console.error('Error al copiar:', err);
  }
};

const copyCLABE = async () => {
  try {
    const clabeText = '014610605907667466';
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(clabeText);
    } else {
      // Fallback para navegadores antiguos o móviles en contextos no seguros
      const textArea = document.createElement("textarea");
      textArea.value = clabeText;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch (err) {
    console.error('Error al copiar:', err);
  }
};

const handleQrError = () => {
  qrLoadError.value = true;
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
