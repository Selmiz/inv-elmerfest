<template>
  <header class="fixed top-0 left-0 w-full z-[1000] bg-[#2691D9]/90 backdrop-blur-md shadow-[0_4px_25px_rgba(0,92,158,0.25)] border-b border-white/10">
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
        <ul class="flex flex-col lg:flex-row list-none px-0 lg:px-4 m-0 items-start lg:items-center absolute lg:relative top-full left-0 w-full lg:w-auto bg-[#005c9e]/95 lg:bg-transparent overflow-hidden lg:overflow-visible transition-[max-height] duration-500 ease-out shadow-[0_10px_15px_rgba(0,0,0,0.15)] lg:shadow-none" :class="isMenuOpen ? 'max-h-[600px]' : 'max-h-0 lg:max-h-full'">
          <li v-for="item in menuItems" :key="item.name" class="m-0 w-full lg:w-auto border-t border-white/10 lg:border-none">
            <a :href="item.href" class="flex items-center gap-2.5 p-[1rem_2rem] lg:p-[1.2rem_1.2rem] text-white no-underline font-['Quicksand',sans-serif] font-bold text-[0.95rem] lg:text-[0.85rem] tracking-[1.5px] transition-all duration-300 hover:bg-[#312C85] hover:text-white" @click="scrollToSection($event, item.href)">
              <!-- Render custom path icons (Tabler Icons) -->
              <svg class="w-[1.25rem] h-[1.25rem] shrink-0 fill-none stroke-current" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                <path v-for="(pathStr, index) in item.paths" :key="index" :d="pathStr" />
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
  { 
    name: 'Inicio', 
    href: '#inicio', 
    // Tabler Icon: home
    paths: [
      'M5 12l-2 0l9 -9l9 9l-2 0',
      'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7',
      'M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6'
    ]
  },
  { 
    name: 'Fiesta', 
    href: '#recepcion', 
    // Tabler Icon: cake
    paths: [
      'M3 20h18v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8z',
      'M3 14.803c.312 .135 .654 .204 1 .197a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1c.35 .007 .692 -.062 1 -.197',
      'M12 4l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z'
    ]
  },
  { 
    name: 'Contador', 
    href: '#contador', 
    // Tabler Icon: clock-hour-2
    paths: [
      'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
      'M12 12l3 -5',
      'M12 7v5'
    ]
  },
  { 
    name: 'Vestimenta', 
    href: '#vestimenta', 
    // Tabler Icon: shirt
    paths: [
      'M15 4h6l2 5h-3v11a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1v-11h-3l2 -5h6a3 3 0 0 0 6 0z'
    ]
  },
  { 
    name: 'Regalo', 
    href: '#regalo', 
    // Tabler Icon: mail-spark
    paths: [
      'M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5',
      'M11.5 19h-6.5a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v5',
      'M3 7l9 6l9 -6'
    ]
  },
  { 
    name: 'Confirmar', 
    href: '#asistencia', 
    // Tabler Icon: calendar-check
    paths: [
      'M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6',
      'M16 3v4',
      'M8 3v4',
      'M4 11h16',
      'M15 19l2 2l4 -4'
    ]
  }
];

const scrollToSection = (event, href) => {
  isMenuOpen.value = false;
  if (href === '#') return;
  
  const element = document.querySelector(href);
  if (element) {
    event.preventDefault();
    element.scrollIntoView({ behavior: 'smooth' });
    history.pushState(null, '', href);
  } else if (href === '#inicio') {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState(null, '', '/#inicio');
  }
};
</script>

<style scoped>
</style>
