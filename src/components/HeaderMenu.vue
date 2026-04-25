<template>
  <header class="fixed top-0 left-0 w-full z-[1000] bg-[#A3044C]/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
    <nav class="relative max-w-[1200px] mx-auto flex justify-between items-center px-4">
      <!-- Music Player at the left corner -->
      <MusicPlayer />

      <div class="flex items-center">
        <!-- Mobile Title & Hamburger -->
        <div class="flex lg:hidden w-full justify-end items-center gap-2 pr-2">
          <span class="text-white font-[Montserrat,sans-serif] font-semibold tracking-[1px] text-[0.8rem] uppercase">Secciones</span>
          <button class="bg-transparent border-none cursor-pointer p-[1.2rem] z-[1001]" @click="toggleMenu" aria-label="Abrir Menú">
            <span class="block w-[25px] h-[3px] my-[5px] mx-auto transition-all duration-300 ease-in-out bg-white" :class="{ 'translate-y-[8px] rotate-45': isMenuOpen }"></span>
            <span class="block w-[25px] h-[3px] my-[5px] mx-auto transition-all duration-300 ease-in-out bg-white" :class="{ 'opacity-0': isMenuOpen }"></span>
            <span class="block w-[25px] h-[3px] my-[5px] mx-auto transition-all duration-300 ease-in-out bg-white" :class="{ '-translate-y-[8px] -rotate-45': isMenuOpen }"></span>
          </button>
        </div>

        <!-- Menu List -->
        <ul class="flex flex-col lg:flex-row list-none px-0 lg:px-4 m-0 items-start lg:items-center absolute lg:relative top-full left-0 w-full lg:w-auto bg-[#C6185C]/90 lg:bg-transparent overflow-hidden lg:overflow-visible transition-[max-height] duration-500 ease-out shadow-[0_10px_15px_rgba(0,0,0,0.1)] lg:shadow-none" :class="isMenuOpen ? 'max-h-[600px]' : 'max-h-0 lg:max-h-full'">
          <li v-for="item in menuItems" :key="item.name" class="m-0 w-full lg:w-auto border-t border-white/10 lg:border-none">
            <a :href="item.href" class="flex items-center gap-2 p-[1rem_2rem] lg:p-[1.2rem_1rem] text-white no-underline font-[Montserrat,sans-serif] text-[0.95rem] lg:text-[0.85rem] font-semibold tracking-[1px] transition-all duration-300 hover:bg-white/15 hover:text-white" @click="scrollToSection($event, item.href)">
              <svg class="w-[1.1rem] h-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                <path :d="item.icon" />
                <path v-if="item.iconExtra" :d="item.iconExtra" />
                <circle v-if="item.iconCircle" :cx="item.iconCircle.cx" :cy="item.iconCircle.cy" :r="item.iconCircle.r" />
              </svg>
              <span>{{ item.name }}</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import MusicPlayer from './MusicPlayer.vue';

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const menuItems = [
  { name: 'Inicio', href: '#inicio', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', iconExtra: 'M9 22V12h6v10' },
  { name: 'Nuestra Historia', href: '#historia', icon: 'M20.83 4.68a6.01 6.01 0 0 0-8.48 0L12 5.05l-.35-.37a6.01 6.01 0 0 0-8.48 8.48L12 21.05l8.83-8.89a6.01 6.01 0 0 0 0-8.48z' },
  { name: 'Familiares', href: '#padres', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', iconCircle: { cx: '9', cy: '7', r: '4' }, iconExtra: 'M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
  { name: 'Ceremonia', href: '#ceremonia', icon: 'M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z', iconCircle: { cx: '12', cy: '10', r: '3' } },
  { name: 'Recepción', href: '#recepcion', icon: 'M18 6L12 12L6 6M12 12V20M8 22H16' },
  { name: 'Regalo', href: '#regalo', icon: 'M20 12V4H4v8M2 12h20M12 22V7M12 7H7.5c-1.38 0-2.5-1.12-2.5-2.5S6.12 2 7.5 2s4.5 5 4.5 5 1-5 4.5-5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5H12' },
  { name: 'Hospedaje', href: '#hoteles', icon: 'M2 4v16M2 8h18a2 2 0 0 1 2 2v10', iconExtra: 'M2 17h20M6 8v9' },
  { name: 'Asistencia', href: '#asistencia', icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14', iconExtra: 'M22 4L12 14.01l-3-3' }
];

const scrollToSection = (event, href) => {
  isMenuOpen.value = false;
  if (href === '#') return;
  
  const element = document.querySelector(href);
  if (element) {
    event.preventDefault();
    element.scrollIntoView({ behavior: 'smooth' });
    // Update URL hash without jumping
    history.pushState(null, '', href);
  } else if (href === '#inicio') {
    // Fallback for Inicio: always scroll to top
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState(null, '', '/#inicio');
  }
};
</script>
