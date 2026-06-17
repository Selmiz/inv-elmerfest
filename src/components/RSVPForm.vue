<template>
  <section ref="sectionRef" class="py-24 px-6 relative flex justify-center items-center overflow-hidden w-full select-none [clip-path:inset(0)]" id="asistencia">
    
    <!-- Background Image -->
    <div class="absolute inset-0 pointer-events-none [clip-path:inset(0)] z-0">
      <picture class="fixed inset-0 w-full h-full pointer-events-none">
        <source srcset="/fotos/fondo/confirm.webp" type="image/webp">
        <img src="/fotos/fondo/confirm.png" class="fixed inset-0 w-full h-full object-cover object-center pointer-events-none" />
      </picture>
    </div>
    
    <!-- Decorative Floating Ring SVG in background -->
    <svg class="w-20 h-20 absolute right-[5%] top-[15%] opacity-15 animate-bob z-0" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill="none" stroke="#FFD25E" stroke-width="15"/>
      <circle cx="50" cy="50" r="40" fill="none" stroke="#FF5E62" stroke-width="15" stroke-dasharray="30 30"/>
    </svg>

    <div 
      class="relative z-10 w-full max-w-[580px] px-2 transition-all duration-[1200ms] ease-out transform"
      :class="animateSection ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'"
    >
      <div class="bg-white/90 backdrop-blur-md p-8 sm:p-12 rounded-[40px] shadow-[0_20px_45px_rgba(0,92,158,0.25)] text-center border-4 border-white/60">
        
        <!-- Header Ring Icon -->
        <div class="w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 shadow-sm">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h2 class="font-lobster text-[#E7180B] text-[2.5rem] sm:text-[3.2rem] mb-2 leading-none">Confirmar Asistencia</h2>
        <p class="mb-8 font-['Quicksand',sans-serif] font-semibold text-gray-500 text-[0.95rem] sm:text-[1.05rem] leading-relaxed">
          ¡Queremos que ese día sea muy especial! Por favor confirma antes del 26 de Junio. 🏖️🍹
        </p>
        
        <form @submit.prevent="submitForm">
          <div class="mb-6 text-left">
            <label for="name" class="block font-sniglet mb-2 text-[#005c9e] text-sm tracking-wider">Nombre Completo</label>
            <input type="text" id="name" v-model="form.name" required 
              @invalid="e => e.target.setCustomValidity('Por favor ingresa tu nombre')"
              @input="e => e.target.setCustomValidity('')"
              placeholder="Ej. Familia Nava" class="w-full p-4 border-2 border-[#00A3FF]/20 rounded-2xl font-['Quicksand',sans-serif] font-bold text-base bg-[#00A3FF]/5 transition-all duration-300 focus:outline-none focus:border-[#FF5E62] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,94,98,0.15)] text-[#005c9e]" />
          </div>

          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="text-left">
              <label for="adults" class="block font-sniglet mb-2 text-[#005c9e] text-sm tracking-wider">Adultos</label>
              <input type="number" id="adults" v-model="form.adults" min="1" max="10" class="w-full p-4 border-2 border-[#00A3FF]/20 rounded-2xl font-['Quicksand',sans-serif] font-bold text-base bg-[#00A3FF]/5 transition-all duration-300 focus:outline-none focus:border-[#FF5E62] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,94,98,0.15)] text-[#005c9e]" />
            </div>
            <div class="text-left">
              <label for="kids" class="block font-sniglet mb-2 text-[#005c9e] text-sm tracking-wider">Niños</label>
              <input type="number" id="kids" v-model="form.kids" min="0" max="10" class="w-full p-4 border-2 border-[#00A3FF]/20 rounded-2xl font-['Quicksand',sans-serif] font-bold text-base bg-[#00A3FF]/5 transition-all duration-300 focus:outline-none focus:border-[#FF5E62] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,94,98,0.15)] text-[#005c9e]" />
            </div>
          </div>
       
          <div v-if="isPastDeadline" class="p-4 bg-red-50 text-[#FF5E62] rounded-2xl border-2 border-red-100 font-['Quicksand',sans-serif] font-bold text-[0.9rem] mb-4">
            Lo sentimos, el periodo de confirmación terminó el 26 de Junio de 2026.
          </div>
          
          <button type="submit" 
            :disabled="isPastDeadline"
            class="w-full py-4 mt-4 flex items-center justify-center gap-3 font-sniglet transition-all duration-300 rounded-full text-white tracking-[2px] uppercase text-xs"
            :class="isPastDeadline ? 'bg-gray-400 cursor-not-allowed opacity-70 grayscale' : 'bg-[#2AA63E] hover:bg-[#128C7E] shadow-[0_5px_15px_rgba(37,211,102,0.3)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.4)]'"
          >
            <!-- WhatsApp SVG Icon -->
            <svg class="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 7.454c-1.679 0-3.325-.449-4.753-1.29l-.341-.202-3.535.927.944-3.444-.221-.352c-.924-1.474-1.413-3.184-1.413-4.945 0-5.184 4.217-9.401 9.403-9.401 2.51 0 4.87.978 6.645 2.753s2.753 4.135 2.753 6.648-4.217 9.401-9.403 9.401m8.887-18.283c-2.371-2.37-5.522-3.676-8.887-3.676-6.918 0-12.545 5.626-12.545 12.544 0 2.211.579 4.37 1.677 6.273l-1.782 6.507 6.656-1.747c1.83.999 3.89 1.528 5.989 1.528h.005c6.917 0 12.545-5.627 12.545-12.545 0-3.353-1.306-6.502-3.677-8.88"/>
            </svg>
            {{ isPastDeadline ? 'Confirmación Cerrada' : 'Confirmar por WhatsApp' }}
          </button>
        </form>

        <div v-if="submitted" class="mt-8 p-4 bg-[#e8f5e9] text-[#2e7d32] rounded-2xl font-bold font-sniglet border border-green-200">
          ¡Gracias por tu confirmación! Redirigiendo...
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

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

const form = ref({
  name: '',
  attending: '',
  adults: 1,
  kids: 0,
  message: ''
});

const submitted = ref(false);

const isPastDeadline = computed(() => {
  const deadline = new Date('2026-07-05T00:00:00');
  return new Date() >= deadline;
});

const submitForm = () => {
  if (isPastDeadline.value) return;
  
  const phoneNumber = '5219511897975';
  const totalGuests = form.value.adults + form.value.kids;
  
  const adultsStr = form.value.adults === 1 ? '1 adulto' : `${form.value.adults} adultos`;
  const kidsStr = form.value.kids === 1 ? '1 niño' : `${form.value.kids} niños`;
  
  const message = `¡Hola! Confirmo con mucho gusto mi asistencia a su increíble pool party. Nombre: ${form.value.name}. Total de personas: ${totalGuests} (${adultsStr} y ${kidsStr}). Será un placer celebrar juntos y brindar por este cumpleaños tan especial. ¡Listos para el chapuzón! Nos vemos pronto. 👙🩳💦`;
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  submitted.value = true;
  
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
    submitted.value = false;
    form.value = { name: '', adults: 1, kids: 0, message: '' };
  }, 1000);
};
</script>

<style scoped>
@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(4deg); }
}
.animate-bob {
  animation: bob 4s ease-in-out infinite;
}
</style>
