<template>
  <section id="historia" class="relative bg-[url('/fotos/novios-historia.png')] bg-fixed bg-cover bg-center text-center py-24 px-8 overflow-hidden min-h-[70vh] md:min-h-screen flex items-center justify-center">
    <!-- Overlay para mejorar legibilidad si es necesario -->
    <div class="absolute inset-0 bg-black/10"></div>
    
    <div class="relative z-10 max-w-[800px] mx-auto fade-in">  
      <!-- Tarjeta de Texto Centrada -->
      <div class="bg-white/80 backdrop-blur-sm rounded-[30px] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] text-left mx-auto transform transition-transform hover:scale-[1.01]">
        <div class="text-center">
          <h3 class="font-accent text-[#034F3B] text-[2.5rem] mb-4 border-b border-accent-gold/20 pb-2 inline-block leading-none">Nuestra Historia</h3>
        </div>
        <div class="space-y-6">
          <p class="font-[Quicksand,sans-serif] text-[#461901] text-text-main leading-[1.5] text-[1.2rem] text-justify font-semibold">
            En Santiago Amoltepec, Oaxaca, el silbato de Jimmy, maestro de educación física, y la voz suave de Anabel, maestra de español, se encontraron entre recreos y libros. Él le enseñó a correr sin miedo y ella le enseñó que las palabras también abrazan.
            De esa lección compartida nacieron <span class="font-medium text-[#CA3519]">Diego y Annia</span>, sus dos poemas con pies ligeros.
          </p>
          
          <p class="font-tangerine font-bold text-[#861043] text-[3rem] leading-[0.88] mt-6 text-center">
            "Hoy Anabel y Jimmy siguen dando clase juntos: La de amarse todos los días sin timbre de salida."
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
