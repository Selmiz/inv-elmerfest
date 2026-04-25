<template>
  <section class="py-12 px-6 md:py-[6rem] md:px-[2rem] text-center min-h-screen flex items-center justify-center relative overflow-hidden" id="hoteles">
    <!-- Fondo girado en móvil -->
    <div class="absolute inset-0 bg-[url('/fotos/fondo/hoteles2.png')] md:bg-[url('/fotos/fondo/hoteles.png')] bg-[length:100%_100%] bg-center bg-no-repeat transform "></div>

    <div class="relative z-10 max-w-[1200px] w-full mx-auto gap-2 fade-in">
      <h2 class="font-accent titulo text-[#034F3B] text-[2.5rem] md:text-[3rem] mb-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] bg-white/60 md:bg-transparent md:backdrop-blur-none px-6 py-1 md:p-0 rounded-[15px] md:rounded-none inline-block md:block">Dónde Hospedarse</h2>
      <p class="font-[Quicksand,sans-serif] subtitulo text-[#461901] text-[1rem] mb:text-[1.5rem] font-medium mb-2 max-w-[800px] mx-auto drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] bg-white/60 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none px-6 py-1 md:p-0 rounded-[15px] md:rounded-none">
        Para su comodidad, hemos seleccionado algunas opciones de hospedaje en Veracruz, cercanas a los lugares del evento.
      </p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-center sm:justify-items-center">
        
        <!-- Tarjetas de Hoteles Dinámicas -->
        <div v-for="(hotel, index) in hoteles" :key="index" class="bg-white/90 backdrop-blur-md w-full max-w-sm border border-accent-gold/20 rounded-[20px] md:rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] flex flex-row md:flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-[5px] mx-auto md:mx-0">
          
          <!-- Carrusel Automático (sin hover) -->
          <a :href="hotel.mapaUrl" target="_blank" class="relative w-1/2 md:w-full min-h-[140px] md:h-[200px] overflow-hidden block flex-shrink-0">
            <template v-for="(img, imgIndex) in hotel.imagenes" :key="imgIndex">
              <img 
                :src="img" 
                class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out" 
                :class="{ 'opacity-100': hotel.currentIndex === imgIndex, 'opacity-0': hotel.currentIndex !== imgIndex }"
                :alt="hotel.nombre" 
              />
            </template>
          </a>

          <!-- Contenido de la Tarjeta -->
          <div class="w-1/2 md:w-full p-2 md:p-6 text-center flex flex-col justify-center items-center">
            
            <a :href="hotel.mapaUrl" target="_blank">
              <h5 class="mt-1 md:mt-4 mb-1 md:mb-2 font-['Cinzel',serif] font-bold text-[1rem] md:text-[1.6rem] text-[#A3044C] leading-tight">{{ hotel.nombre }}</h5>
            </a>
            
            <div class="mb-2 md:mb-6 flex-grow flex items-center justify-center text-[#1E1A4D] text-[2rem] md:text-[3rem]">
              <a :href="`tel:${hotel.texto.replace(/[^0-9+]/g, '')}`" class="font-['Merriweather',serif] font-bold flex items-center justify-center text-[0.7rem] md:text-[0.9rem] text-center text-[#1C69A8] hover:text-[#1447E6] transition-colors focus:outline-none">
                <svg class="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 flex-shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span>{{ hotel.texto }}</span>
              </a>
            </div>

            <a :href="hotel.mapaUrl" target="_blank" class="mt-auto md:mt-0 inline-flex items-center text-white bg-accent-gold border border-transparent bg-[#F0B13B] hover:bg-[#D0872E] hover:text-white font-['Lato',sans-serif] font-bold uppercase tracking-[0.5px] md:tracking-[1px] rounded-[8px] md:rounded-[15px] text-[0.65rem] md:text-sm px-2 py-1.5 md:px-6 md:py-3 transition-colors duration-300 focus:outline-none">
              Ver mapa
              <svg class="w-4 h-4 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const hoteles = ref([
  {
    nombre: 'Hotel IMPALA',
    texto: '(+52) 2299370169',
    mapaUrl: 'https://maps.app.goo.gl/SZTicYDm3LBMEXVK9',
    imagenes: [
      '/fotos/hoteles/impala/impala1.png',
      '/fotos/hoteles/impala/impala2.png',
      '/fotos/hoteles/impala/impala3.png'
    ],
    currentIndex: 0
  },
  {
    nombre: 'Hotel RIAS',
    texto: '(+52) 2299325399',
    mapaUrl: 'https://maps.app.goo.gl/nLwxceTqo5wYJvvz7',
    imagenes: [
      '/fotos/hoteles/rias/rias1.png',
      '/fotos/hoteles/rias/rias2.png',
      '/fotos/hoteles/rias/rias3.png'
    ],
    currentIndex: 0
  },
  {
    nombre: 'Hotel ÑU',
    texto: '(+52) 2299370918',
    mapaUrl: 'https://maps.app.goo.gl/u7bVu6sNbaL9hK1s5',
    imagenes: [
      '/fotos/hoteles/nu/nu1.png',
      '/fotos/hoteles/nu/nu2.png',
      '/fotos/hoteles/nu/nu3.png',
      '/fotos/hoteles/nu/nu4.png'
    ],
    currentIndex: 0
  }
]);

let slideTimer = null;

onMounted(() => {
  slideTimer = setInterval(() => {
    hoteles.value.forEach(hotel => {
      // Avanzar al siguiente index automáticamente cada segundo
      if (hotel.imagenes.length > 1) {
        hotel.currentIndex = (hotel.currentIndex + 1) % hotel.imagenes.length;
      }
    });
  }, 5000); // 5 segundos
});

onUnmounted(() => {
  if (slideTimer) clearInterval(slideTimer);
});
</script>

<style scoped>
</style>
