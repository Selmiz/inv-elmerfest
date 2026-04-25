<template>
  <section id="inicio" class="relative h-[100vh] flex items-center justify-center text-center bg-cover bg-center bg-[url('/fotos/fondo/fondo2.png')] md:bg-[url('/fotos/fondo/fondo1.png')] bg-scroll">
    <div class="relative tarj z-10 md:translate-y-[500px] px-6 py-1 md:px-5 md:py-1 md:pb-5 md:pt-[1px] md:pt-5 w-[90vw] max-w-[360px] md:max-w-[700px] bg-white/40 backdrop-blur-sm rounded-[40px] shadow-[0_15px_35px_rgba(0,0,0,0.15)] fade-in">

      <h3 class="font-cinzel font-semibold text-[1.3rem] md:text-[1.8rem] text-[#2e6f40] mb-1 md:translate-y-[30px] tracking-[3px]">Nuestra Boda</h3>
      <div class="translate-y-[7px] ">
        <h1 class="font-parisienne md:font-mea font-normal nov text-[#1E1A4D] text-[3rem] md:text-[3.3rem] m-0 leading-[0.8] md:translate-y-[30px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]"> Anabel Valdez Morales</h1>
        <h1 class="font-parisienne md:font-mea font-normal nov text-[#1E1A4D] text-[1.5rem] md:text-[2rem] my-1 leading-none md:translate-y-[30px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]">Y</h1>
        <h1 class="font-parisienne md:font-mea font-normal nov text-[#1E1A4D] text-[3rem] md:text-[3.3rem] md:pb-3 m-0 leading-[0.8] md:translate-y-[30px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]">Miky   Jimmy Nava Avalos</h1>
        <p class="font-heading text-[1rem] md:text-[1.3rem] text-text-main border-y border-y-accent-gold inline-block py-1 px-4 md:px-6 md:translate-y-[30px] tracking-[2px] mt-2  md:translate-y-[10px]">17 de Julio de 2026</p>
      </div>
    </div>

    <!-- Scroll Indicator (Moved outside the card to be at the section bottom) -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 text-[0.8rem] uppercase tracking-[2px] flex flex-col items-center gap-2 z-20">
      <span>Desliza hacia abajo</span>
      <div class="animate-bounce text-[1.2rem]">↓</div>
    </div>
  </section>
</template>
