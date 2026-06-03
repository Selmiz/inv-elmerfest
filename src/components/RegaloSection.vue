<template>
  <section class="py-4 px-2 md:py-[2rem] md:px-[2rem] text-center min-h-screen flex items-center justify-center relative overflow-hidden" id="regalo">
    <!-- Fondo adaptivo -->
    <div class="absolute inset-0 bg-[url('/fotos/fondo/regalo-mv.png')] md:bg-[url('/fotos/fondo/regalo.png')] bg-cover bg-center bg-no-repeat"></div>
    
    <div class="relative z-10 max-w-[800px] mx-auto fade-in">
      <div class="bg-transparent backdrop-blur-md rounded-[30px] p-2 md:p-8">
        
        <div class="mb-8">       
          <div class="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-stretch w-full mb-8">
              <!-- Opción 1: Lluvia de Sobres -->
              <div class="flex-1 bg-white/95 backdrop-blur-sm p-6 md:p-8 border border-white/40 border-t-[6px] border-t-accent-gold rounded-[30px] shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between items-center text-center">
                <div class="flex flex-col items-center w-full">
                  <!-- Icono de Sobre / Urna -->
                  <div class="w-16 h-16 bg-[#FADBD8]/40 border border-accent-gold/30 rounded-full flex items-center justify-center mb-4 text-[#A3044C]">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 8h8a1 1 0 011 1v4a1 1 0 01-1 1H8a1 1 0 01-1-1V9a1 1 0 011-1zM7.5 9.5L12 12l4.5-2.5M12 2v3m0 0l-2-1m2 1l2-1"></path>
                    </svg>
                  </div>
                  
                  <h3 class="font-rouge-script text-[#344C3D] text-[2.5rem] md:text-[2.8rem] leading-none mb-1">Lluvia de Sobres</h3>
                  
                  <div class="flex items-center justify-center gap-1.5 mb-4">
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                    <span class="text-xs text-accent-gold-dark font-['Montserrat',sans-serif] uppercase tracking-[1px]">En la fiesta</span>
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                  </div>
                  
                  <p class="font-['Quicksand',sans-serif] text-[0.95rem] text-[#460809] leading-relaxed">
                   El mejor regalo es compartir este momento con ustedes. Pero si desean obsequiarme algo más, un aporte en efectivo en sobre será recibido con mucho cariño.
                  </p>
                </div>
              </div>
              
              <!-- Opción 2: Transferencia -->
              <div class="flex-1 bg-white/95 backdrop-blur-sm p-6 md:p-8 border border-white/40 border-t-[6px] border-t-accent-gold rounded-[30px] shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between items-center text-center relative">
                <div class="flex flex-col items-center w-full">
                  <!-- Icono de Transferencia -->
                  <div class="w-16 h-16 bg-[#FADBD8]/40 border border-accent-gold/30 rounded-full flex items-center justify-center mb-4 text-[#A3044C]">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                    </svg>
                  </div>
                  
                  <h3 class="font-rouge-script text-[#344C3D] text-[2.5rem] md:text-[2.8rem] leading-none mb-1">Transferencia</h3>
                  <div class="flex items-center justify-center gap-1.5 mb-4">
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                    <span class="text-xs text-accent-gold-dark font-['Montserrat',sans-serif] uppercase tracking-[1px]">Regalo Digital</span>
                    <span class="h-[1px] w-6 bg-accent-gold/50"></span>
                  </div>
                  
                  <p class="font-['Quicksand',sans-serif] text-[0.95rem] text-[#460809] leading-relaxed">
                    Su compañía hará este día inolvidable. Cualquier muestra de afecto mediante transferencia será sinceramente apreciada.
                  </p>

                  <!-- CoDi QR Code Generator -->
                  <div class="mt-1 pt-1  border-gray-100/50 w-full flex flex-col items-center">
                    <h4 class="font-['Montserrat',sans-serif] text-[0.75rem] font-bold text-gray-500 uppercase tracking-wider mb-2">Generar QR de Pago (CoDi)</h4>
                    
                    <div class="w-full max-w-[240px] flex flex-col gap-2">
                      <!-- Gift Amount Input -->
                      <div class="relative w-full">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-xs">$</span>
                        <input 
                          type="number" 
                          v-model.number="giftAmount" 
                          placeholder="Ingresa tu regalo" 
                          min="1"
                          class="w-full pl-7 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold-dark focus:border-accent-gold-dark font-['Quicksand',sans-serif] text-[#1E1A4D] text-center"
                        />
                      </div>
                      
                      <!-- Generate Button -->
                      <button 
                        @click="generateCodiQR"
                        class="w-full py-2 px-4 bg-[#344C3D] hover:bg-[#192E03] text-white font-sniglet text-[0.7rem] uppercase tracking-[1px] rounded-lg transition-colors duration-300 flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5.01 20H7a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                        </svg>
                        Generar QR CoDi
                      </button>
                    </div>
                    
                    <!-- QR Code Display Area (Transitions in when qrGenerated is true) -->
                    <div v-if="qrGenerated" class="mt-3 flex flex-col items-center bg-white p-3 rounded-2xl border border-gray-100 shadow-sm w-full max-w-[240px] transition-all duration-300">
                      <!-- Dynamic QR Code Image -->
                      <div class="relative p-1 bg-white rounded-lg border border-gray-100">
                        <img 
                          :src="codiQrUrl" 
                          alt="Código QR CoDi" 
                          class="w-36 h-36 object-contain"
                        />
                        <!-- Mini Badge in the Center -->
                        <div class="absolute inset-0 m-auto w-7 h-7 bg-white rounded-full border border-gray-200 flex items-center justify-center shadow-md">
                          <span class="text-[0.65rem] font-bold text-[#097A3E]">CoDi</span>
                        </div>
                      </div>
                      
                      <span class="mt-2 text-xs font-bold text-[#097A3E] font-['Montserrat',sans-serif]">Regalo: ${{ giftAmountFormatted }} MXN</span>
                      <span class="text-[0.6rem] text-gray-400 mt-0.5 text-center leading-tight">Escanea desde tu app bancaria móvil</span>
                    </div>
                  </div>
                </div>

        
            </div>
            
            <!-- Mensaje de agradecimiento -->
            <div class="mt-8 p-4 bg-white/80 backdrop-blur-sm border border-accent-gold/20 rounded-[20px] shadow-sm max-w-[500px] mx-auto">
              <p class="font-accent text-[#A3044C] text-[1.8rem] md:text-[2.5rem] leading-none m-0">¡Gracias por su obsequio!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

// Enlace de transferencia para el botón (puedes reemplazarlo con tu link de Mercado Pago, PayPal o de tu banco)
const transferUrl = ref('https://link.mercadopago.com.mx/tu-enlace');

const copyStatus = ref('');
const giftAmount = ref(null);
const qrGenerated = ref(false);
const codiQrUrl = ref('');

const giftAmountFormatted = computed(() => {
  return giftAmount.value ? giftAmount.value.toLocaleString('es-MX', { minimumFractionDigits: 2 }) : '0.00';
});

const generateCodiQR = () => {
  if (!giftAmount.value || giftAmount.value <= 0) {
    alert("Por favor ingresa un monto válido para tu regalo.");
    return;
  }
  
  // Construct dynamic data payload (mocking CoDi structure with real data)
  const payload = `codi://cobro?v=1&c=1&banco=Santander&clabe=014610566866912304&beneficiario=Miky+Jimmy+Nava+Avalos&monto=${giftAmount.value}&concepto=Regalo+Graduacion&ref=${Math.floor(Math.random() * 900000) + 100000}`;
  
  // Generate QR code using public api
  codiQrUrl.value = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(payload)}`;
  qrGenerated.value = true;
};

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
