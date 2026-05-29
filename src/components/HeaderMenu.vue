<template>
  <header class="fixed top-0 left-0 w-full z-[1000] bg-[#344C3D]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
    <nav class="relative max-w-[1200px] mx-auto flex justify-between items-center pl-4 pr-2 py-2 lg:px-4">
      <!-- Mobile Title & Hamburger (Left side on mobile, hidden on desktop) -->
      <div class="flex lg:hidden items-center gap-1 order-1">
        <button class="bg-transparent border-none cursor-pointer p-3 z-[1001] -ml-2 transition-all duration-300 flex flex-col justify-center items-start gap-[5px]" @click="toggleMenu" aria-label="Abrir Menú">
          <span class="block h-[2.5px] rounded-full bg-white transition-all duration-300 ease-in-out" :class="isMenuOpen ? 'w-[24px] translate-y-[7.5px] rotate-45' : 'w-[24px]'"></span>
          <span class="block h-[2.5px] rounded-full bg-white transition-all duration-300 ease-in-out" :class="isMenuOpen ? 'w-0 opacity-0' : 'w-[16px]'"></span>
          <span class="block h-[2.5px] rounded-full bg-white transition-all duration-300 ease-in-out" :class="isMenuOpen ? 'w-[24px] -translate-y-[7.5px] -rotate-45' : 'w-[20px]'"></span>
        </button>
      </div>

      <!-- Menu List (Dropdown on mobile, Left side on desktop) -->
      <div class="order-2 lg:order-2 flex items-center -mr-2 lg:mr-0">
        <ul class="flex flex-col lg:flex-row list-none px-0 lg:px-4 m-0 items-start lg:items-center absolute lg:relative top-full left-0 w-full lg:w-auto bg-[#344C3D]/90 lg:bg-transparent overflow-hidden lg:overflow-visible transition-[max-height] duration-500 ease-out shadow-[0_10px_15px_rgba(0,0,0,0.1)] lg:shadow-none" :class="isMenuOpen ? 'max-h-[600px]' : 'max-h-0 lg:max-h-full'">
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

      <!-- Music Player (Right side on mobile, Right side on desktop) -->
      <div class="order-3 lg:order-1 flex items-center">
        <MusicPlayer />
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
  { name: 'Contador', href: '#contador', icon: 'M20.83 4.68a6.01 6.01 0 0 0-8.48 0L12 5.05l-.35-.37a6.01 6.01 0 0 0-8.48 8.48L12 21.05l8.83-8.89a6.01 6.01 0 0 0 0-8.48z' },
  { name: 'Agradecimiento', href: '#agradecimiento', icon: 'M20.83 4.68a6.01 6.01 0 0 0-8.48 0L12 5.05l-.35-.37a6.01 6.01 0 0 0-8.48 8.48L12 21.05l8.83-8.89a6.01 6.01 0 0 0 0-8.48z' },
  { name: 'Familiares', href: '#padres', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', iconCircle: { cx: '9', cy: '7', r: '4' }, iconExtra: 'M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
  { name: 'Festejo', href: '#recepcion', icon: 'M18 6L12 12L6 6M12 12V20M8 22H16' },
  { name: 'Regalo', href: '#regalo', icon: 'M20 12V4H4v8M2 12h20M12 22V7M12 7H7.5c-1.38 0-2.5-1.12-2.5-2.5S6.12 2 7.5 2s4.5 5 4.5 5 1-5 4.5-5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5H12' },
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
