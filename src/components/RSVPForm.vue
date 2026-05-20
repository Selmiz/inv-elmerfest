<template>
  <section style="background-image: url('/fotos/novios2.png')" class="py-24 px-8 bg-cover bg-center bg-fixed relative flex justify-center items-center before:content-[''] before:absolute before:inset-0 before:bg-black/40" id="asistencia">
    <div class="relative z-10 w-full max-w-[600px] fade-in">
      <div class="bg-white/80 backdrop-blur-md p-12 max-[600px]:px-6 max-[600px]:py-8 rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.3)] text-center border border-white/20">
        <h2 class="font-accent text-[#034F3B] text-[2.3rem] md:text-[3rem] mb-2">Confirmar Asistencia</h2>
        <p class="mb-8 subtitulo text-[#510424] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] text-[1rem] md:text-[1.2rem]">Esperamos que nos puedas acompañar a nuestra <b>Celebración el día 30 de Diciembre de 2026</b> y hagamos un día tan especial. Ayúdanos a confirmar antes del 01 de Junio de 2026 para que el día de nuestra boda todo salga perfecto.</p>
        
        <form @submit.prevent="submitForm">
          <div class="mb-6 text-left">
            <label for="name" class="block subtitulo mb-2 text-[#1E1A4D] font-semibold">Nombre</label>
            <input type="text" id="name" v-model="form.name" required 
              @invalid="e => e.target.setCustomValidity('Ingrese su nombre, porfavor')"
              @input="e => e.target.setCustomValidity('')"
              placeholder="Ej. Familia Pérez" class="w-full p-3 border border-[#E3EDE9] rounded font-[Lato,sans-serif] text-base bg-[#F0F7F4] transition-all duration-300 focus:outline-none focus:border-accent-gold focus:bg-white focus:shadow-[0_0_0_2px_rgba(197,168,128,0.2)]" />
          </div>

          <div class="mb-6 text-left">
            <label for="guests" class="block subtitulo mb-2 text-[#1E1A4D] font-semibold">Número de personas</label>
            <input type="number" id="guests" v-model="form.guests" min="1" max="10" class="w-full p-3 border border-[#E3EDE9] rounded font-[Lato,sans-serif] text-base bg-[#F0F7F4] transition-all duration-300 focus:outline-none focus:border-accent-gold focus:bg-white focus:shadow-[0_0_0_2px_rgba(197,168,128,0.2)]" />
          </div>
       
          <div v-if="isPastDeadline" class="p-4 bg-red-50 text-[#A3044C] rounded-lg border border-red-100 font-['Montserrat',sans-serif] text-[0.9rem] mb-4">
            Lo sentimos, el periodo de confirmación ha terminado el 01 de Junio de 2026.
          </div>
          
          <button type="submit" 
            :disabled="isPastDeadline"
            class="btn w-full mt-4 font-bold flex items-center justify-center gap-3 font-['Elms_Sans',sans-serif] transition-all duration-300"
            :class="isPastDeadline ? 'bg-gray-400 cursor-not-allowed opacity-70 grayscale' : 'bg-[#25D366] hover:bg-[#128C7E] hover:text-white border-transparent hover:border-transparent'"
          >
            <svg class="w-5 h-4 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 7.454c-1.679 0-3.325-.449-4.753-1.29l-.341-.202-3.535.927.944-3.444-.221-.352c-.924-1.474-1.413-3.184-1.413-4.945 0-5.184 4.217-9.401 9.403-9.401 2.51 0 4.87.978 6.645 2.753s2.753 4.135 2.753 6.648-4.217 9.401-9.403 9.401m8.887-18.283c-2.371-2.37-5.522-3.676-8.887-3.676-6.918 0-12.545 5.626-12.545 12.544 0 2.211.579 4.37 1.677 6.273l-1.782 6.507 6.656-1.747c1.83.999 3.89 1.528 5.989 1.528h.005c6.917 0 12.545-5.627 12.545-12.545 0-3.353-1.306-6.502-3.677-8.88"/>
            </svg>
            {{ isPastDeadline ? 'Confirmación Cerrada' : 'Confirmar' }}
          </button>
        </form>

        <div v-if="submitted" class="mt-8 p-4 bg-[#e8f5e9] text-[#2e7d32] rounded font-bold fade-in">
          ¡Gracias por tu confirmación!
        </div>
      </div>
    </div>

    <!-- Mobile Footer -->
    <footer class="md:hidden absolute bottom-0 left-0 w-full bg-[#162456] text-[#FEF9C2] py-2 flex justify-center items-center text-[0.6rem] font-['Michroma',sans-serif] z-20 tracking-wider">
      <p>
        Elaborado por 
        <a href="https://innovanego.com/" target="_blank" class="font-bold text-[#1447E6] hover:text-[#21BCFF] transition-colors duration-300 ml-1">
          INNOVANEGO
        </a>
      </p>
    </footer>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

const form = ref({
  name: '',
  attending: '',
  guests: 1,
  message: ''
});

const submitted = ref(false);

const isPastDeadline = computed(() => {
  const deadline = new Date('2026-06-01T00:00:00');
  return new Date() >= deadline;
});

const submitForm = () => {
  if (isPastDeadline.value) return;
  
  const phoneNumber = '5219511197627';
  const message = `Buen dia, soy ${form.value.name} te confirmo nuestra asistencia para ${form.value.guests} personas, espero que la pasemos increible, estamos muy emocionados por su gran boda. Saludos`;
  
  // URL Encode the message
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  // Show thank you message locally first
  submitted.value = true;
  
  // Redirect to WhatsApp after a short delay so they see the thank you message
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
    submitted.value = false;
    form.value = { name: '', guests: 1, message: '' };
  }, 1000);
};
</script>
