<template>
  <section class="py-12 px-6 md:py-[6rem] md:px-[2rem] bg-[url('/fotos/recepcion2.png')] md:bg-[url('/fotos/recepcion.png')] bg-cover bg-center bg-fixed bg-no-repeat text-center md:min-h-screen flex items-center justify-center relative" id="recepcion">
    <div class="max-w-[1000px] w-full mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[3rem] mt-8">
        <!-- Recepción -->
        <div class="bg-white/80 p-2 md:p-[3rem_2rem] rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-t-[2px] border-t-accent-gold transition-transform duration-300 fade-in flex flex-col justify-center h-full" id="recepcion-info">
          <h2 class="font-accent text-[#1E1A4D] text-[3rem] mb-1 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">Recepción</h2>
          <div class="flex items-center justify-center gap-2">
            <div class="text-[1.7rem] copas leading-none">🥂</div>
          </div>
          <p class="font-['Rum_Raisin',sans-serif] text-[2rem] text-[#A3044C] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] mb-1">30 de Diciembre 2026</p>
          <p class="font-['Grenze',serif] text-[2rem] md:text-[2.5rem] text-[#A3044C] mb-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] leading-none mb-1">15:00 hrs</p><br>
          <p class="font-['Fleur_De_Leah',cursive] salon text-[3rem] md:text-[3.5rem] text-[#0D542B] mb-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] leading-none mb-1">Quinta Casa <br> del Árbol</p>
          <p class="dir font-['Paprika',serif] text-[0.9rem] text-[#1E1A4D] mb-2">Álvaro Obregón 48, Coyol Ivec, 91780, Veracruz, Ver.</p>
        </div>

        <!-- Mapa de la Recepción -->
        <div class="bg-white/80 p-4 rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-t-[4px] border-t-accent-gold transition-transform duration-300 ease hover:-translate-y-[5px] fade-in h-min-[300px] h-full flex flex-col mt-6 md:mt-0">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3768.7638825178747!2d-96.1507979!3d19.1618102!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c3415eaf9c7369%3A0x8448ae04ad507832!2sQuinta%20Casa%20Del%20%C3%81rbol!5e0!3m2!1ses!2smx!4v1777062020621!5m2!1ses!2smx" 
            width="100%" 
            height="100%" 
            class="rounded-[20px] min-h-[300px] flex-grow" 
            style="border:0;" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
