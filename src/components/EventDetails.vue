<template>
  <section class="py-12 px-6 md:py-[6rem] md:px-[2rem] bg-[url('/fotos/parroquia2.png')] md:bg-[url('/fotos/parroquia.png')] bg-cover bg-center bg-fixed bg-no-repeat text-center md:min-h-screen flex items-center justify-center relative" id="ceremonia">
    <div class="max-w-[1000px] w-full mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[3rem] mt-8">
        <!-- Ceremonia -->
        <div class="bg-white/80 p-8 py-1 md:p-[3rem_2rem] rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-t-[4px] border-t-accent-gold transition-transform duration-300 ease hover:-translate-y-[5px] fade-in flex flex-col justify-center h-full">
          <h2 class="font-accent text-[#034F3B] text-[3rem] mb-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">Ceremonia</h2>
          <div class="flex items-center justify-center gap-2">
            <div class="text-[1.7rem] leading-0.8 mb-1">💍</div><br>
          </div>
          <p class="font-['Rum_Raisin',sans-serif] text-[2rem] text-[#A3044C] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] leading-0.8 mb-1">17 de Julio 2026</p>
           <p class="font-['Grenze',serif] fecha_iglesia text-[2rem] md:text-[2.5rem] text-[#A3044C] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] leading-none mb-2">13:00 hrs</p>
          <p class="font-['Grenze',serif] iglesia text-[2rem] md:text-[2.5rem] text-[#1E1A4D] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] leading-none mb-1">Parroquia Beato Ángel Dario Acosta Zurita</p>
          <p class="dir font-['Paprika',serif] text-[0.9rem] text-[#1E1A4D] mb-8">Carlos Virreyes 814, Camino Real, 91800 Veracruz, Ver.</p>
        </div>

        <!-- Mapa de la Ceremonia -->
        <div class="bg-white/80 p-4 rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-t-[4px] border-t-accent-gold transition-transform duration-300 ease hover:-translate-y-[5px] fade-in h-min-[300px] h-full flex flex-col">
          <iframe 
            src="https://maps.google.com/maps?q=Parroquia+Beato+Angel+Dario+Acosta+Zurita+Veracruz&t=&z=15&ie=UTF8&iwloc=&output=embed" 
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
