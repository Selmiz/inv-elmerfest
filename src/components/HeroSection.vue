<template>
  <section 
    id="inicio" 
    class="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-16 md:py-0 w-full select-none transition-all duration-500"
  >
    
    <!-- Alberca: Animated Water Ripples Background with Pool Tiles and Shimmer -->
    <div 
      class="absolute inset-0 transition-all duration-500"
    >
      <!-- Pool tile grid overlay -->
      <div class="absolute inset-0 bg-pool-grid pointer-events-none opacity-20"></div>
      
      <!-- Water shimmer animation -->
      <div class="absolute inset-0 water-shimmer opacity-35 pointer-events-none mix-blend-color-dodge"></div>

      <svg class="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-pool-ripples" width="160" height="160" patternUnits="userSpaceOnUse">
            <path d="M 0 80 Q 40 60, 80 80 T 160 80" fill="none" stroke="white" stroke-width="2.5" opacity="0.3" class="ripple-path-1" />
            <path d="M 0 120 Q 40 100, 80 120 T 160 120" fill="none" stroke="white" stroke-width="2.5" opacity="0.2" class="ripple-path-2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-pool-ripples)" />
      </svg>
      <!-- Sun Rays Reflection effect -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.45)_0%,transparent_60%)]"></div>
    </div>

    <!-- Metallic Pool Ladder - Top Right Edge -->
    <div class="absolute top-0 right-[8%] z-10 pointer-events-none drop-shadow-[0_6px_8px_rgba(0,0,0,0.25)] scale-125 md:scale-150 origin-top">
      <svg width="40" height="120" viewBox="0 0 40 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Shiny steel handrails -->
        <path d="M10 -10 C10 15, 6 25, 6 45 L6 110" stroke="#f1f5f9" stroke-width="4.5" stroke-linecap="round" />
        <path d="M10 -10 C10 15, 6 25, 6 45 L6 110" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />
        
        <path d="M30 -10 C30 15, 34 25, 34 45 L34 110" stroke="#f1f5f9" stroke-width="4.5" stroke-linecap="round" />
        <path d="M30 -10 C30 15, 34 25, 34 45 L34 110" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />
        
        <!-- Ladder Steps -->
        <line x1="6" y1="55" x2="34" y2="55" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
        <line x1="6" y1="55" x2="34" y2="55" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />
        
        <line x1="6" y1="78" x2="34" y2="78" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
        <line x1="6" y1="78" x2="34" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />

        <line x1="6" y1="101" x2="34" y2="101" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
        <line x1="6" y1="101" x2="34" y2="101" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />
      </svg>
    </div>

    <!-- 1. Areca Palm / Palm Tree - Top Left -->
    <div class="absolute left-[-15px] top-[8%] rotate-[10deg] animate-wobble z-20 scale-110 md:scale-135 drop-shadow-[0_8px_16px_rgba(255,0,127,0.15)]">
      <svg class="w-28 h-32" viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="palm-stem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#FF9100" stop-opacity="0.5"/>
          </linearGradient>
          <linearGradient id="palm-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00FFCC" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#00E676" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <!-- Elegant stem -->
        <path d="M 30 105 C 33 75, 25 45, 40 25" stroke="url(#palm-stem-grad)" stroke-width="2.2" stroke-linecap="round" />
        <!-- Minimalist pinnate leaves -->
        <path d="M 40 25 Q 65 15, 80 28" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M 40 25 Q 15 15, 10 32" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M 38 40 Q 62 30, 75 48" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M 35 48 Q 12 35, 8 55" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M 35 60 Q 60 55, 68 75" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M 32 72 Q 15 65, 12 85" stroke="url(#palm-leaf-grad)" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- Highlights -->
        <path d="M 40 25 Q 65 15, 80 28" stroke="rgba(255,255,255,0.5)" stroke-width="0.8" stroke-linecap="round" fill="none" />
        <path d="M 40 25 Q 15 15, 10 32" stroke="rgba(255,255,255,0.5)" stroke-width="0.8" stroke-linecap="round" fill="none" />
      </svg>
    </div>

    <!-- 3. Inflatable Flamingo Float - Top Center-Right -->
    <div class="absolute right-[26%] top-[10%] animate-float-slow z-20 scale-100 md:scale-120 drop-shadow-[0_8px_20px_rgba(255,23,68,0.18)]">
      <svg class="w-20 h-24" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="flamingo-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF1744" stop-opacity="0.85"/>
            <stop offset="50%" stop-color="#FF007F" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#FF80BF" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <!-- Inflatable Ring Body -->
        <ellipse cx="40" cy="55" rx="30" ry="18" fill="url(#flamingo-pink)" stroke="rgba(255,255,255,0.6)" stroke-width="1.8" />
        <!-- Neck & Head -->
        <path d="M 50 50 C 50 35, 62 20, 58 10 C 54 4, 46 8, 44 14 C 42 20, 32 30, 30 42" stroke="url(#flamingo-pink)" stroke-width="8" stroke-linecap="round" fill="none" />
        <!-- Beak -->
        <path d="M 44 14 C 43 14, 38 16, 36 20" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" />
        <path d="M 36 20 L 32 24" stroke="#000000" stroke-width="3" stroke-linecap="round" fill="none" />
        <!-- Eye -->
        <circle cx="48" cy="12" r="1.2" fill="#FFFFFF" />
      </svg>
    </div>

    <!-- 4. Luxury Beach Ball - Top left -->
    <div class="absolute left-[10%] top-[5%] animate-bob z-20 hover:scale-110 active:rotate-45 transition-all duration-500 scale-110 md:scale-125 cursor-pointer" @click="bounceBall">
      <svg class="w-24 h-24 drop-shadow-[0_8px_24px_rgba(0,229,255,0.2)] rounded-full" :class="{ 'animate-bounce': isBouncing }" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beachball-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#D500F9" stop-opacity="0.4"/>
          </linearGradient>
          <linearGradient id="beachball-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#2979FF" stop-opacity="0.4"/>
          </linearGradient>
        </defs>
        <!-- Sphere body with soft white glow -->
        <circle cx="50" cy="50" r="46" fill="rgba(255,255,255,0.15)" stroke="rgba(0,229,255,0.7)" stroke-width="1.8" />
        <!-- Curved stripes -->
        <path d="M 50 4 C 32 20, 32 80, 50 96" stroke="rgba(0,229,255,0.6)" stroke-width="1.8" />
        <path d="M 50 4 C 68 20, 68 80, 50 96" stroke="rgba(0,229,255,0.6)" stroke-width="1.8" />
        <!-- Fill segments with soft translucent colors -->
        <path d="M 50 4 C 32 20, 32 80, 50 96 C 22 75, 22 25, 50 4 Z" fill="url(#beachball-grad-1)" />
        <path d="M 50 4 C 68 20, 68 80, 50 96 C 78 75, 78 25, 50 4 Z" fill="url(#beachball-grad-2)" />
        <!-- Center circle -->
        <circle cx="50" cy="50" r="7" fill="#FFFFFF" stroke="rgba(255,255,255,0.8)" stroke-width="1.5" />
      </svg>
    </div>

    <!-- 5. Exotic Watermelon Slice - Center Left-Center -->
    <div class="absolute left-[5%] top-[40%] animate-jump rotate-[-10deg] drop-shadow-[0_8px_16px_rgba(255,0,127,0.18)] z-20 scale-105 md:scale-125">
      <svg class="w-18 h-18" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="watermelon-pulp" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#FF1744" stop-opacity="0.5"/>
          </linearGradient>
          <linearGradient id="watermelon-rind" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00FFCC" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#00E676" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <!-- Rind -->
        <path d="M 6 30 A 24 24 0 0 0 54 30 Z" fill="none" stroke="url(#watermelon-rind)" stroke-width="4.5" stroke-linecap="round" />
        <!-- White inner rind line -->
        <path d="M 9 30 A 21 21 0 0 0 51 30 Z" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.2" />
        <!-- Red Pulp -->
        <path d="M 12 30 A 18 18 0 0 0 48 30 Z" fill="url(#watermelon-pulp)" />
        <!-- Seeds -->
        <circle cx="22" cy="38" r="1.5" fill="#FFD600" />
        <circle cx="30" cy="42" r="1.5" fill="#FFD600" />
        <circle cx="38" cy="38" r="1.5" fill="#FFD600" />
      </svg>
    </div>

    <!-- 6. Luxury Sunglasses - Center Right-Center -->
    <div class="absolute right-[5%] top-[42%] animate-wobble rotate-[15deg] drop-shadow-[0_8px_16px_rgba(255,0,127,0.18)] z-20 scale-105 md:scale-125">
      <svg class="w-20 h-16" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lens-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.9"/>
            <stop offset="50%" stop-color="#FF9100" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#FFD600" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <!-- Golden Frame/Stems -->
        <path d="M 12 40 L 5 28 M 88 40 L 95 28" stroke="#FFD600" stroke-width="1.8" stroke-linecap="round" />
        <!-- Lens Frames (Gold Wireframe) -->
        <rect x="15" y="28" width="30" height="24" rx="12" stroke="#FFD600" stroke-width="1.8" fill="url(#lens-grad)" />
        <rect x="55" y="28" width="30" height="24" rx="12" stroke="#FFD600" stroke-width="1.8" fill="url(#lens-grad)" />
        <!-- Bridge -->
        <path d="M 45 34 Q 50 31, 55 34" stroke="#FFD600" stroke-width="1.8" stroke-linecap="round" />
        <!-- White lens shine reflections -->
        <path d="M 20 33 L 30 33" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.6" />
        <path d="M 60 33 L 70 33" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.6" />
      </svg>
    </div>

    <!-- 7. Inflatable Donut Float - Bottom Left -->
    <div class="absolute left-[8%] bottom-[16%] rotate-[-12deg] drop-shadow-[0_12px_24px_rgba(213,0,249,0.18)] z-20 hover:scale-105 transition-transform duration-300 scale-110 md:scale-135 animate-bob">
      <svg viewBox="0 0 100 100" class="w-24 h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="donut-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFD600" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#FF9100" stop-opacity="0.3"/>
          </linearGradient>
          <linearGradient id="donut-frosting" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#D500F9" stop-opacity="0.45"/>
          </linearGradient>
        </defs>
        <!-- Main Donut Dough ring -->
        <circle cx="50" cy="50" r="32" stroke="url(#donut-body)" stroke-width="16" />
        <circle cx="50" cy="50" r="32" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
        <!-- Wavy Frosting layer -->
        <path d="M 50 14 C 54 14, 56 18, 60 18 C 64 18, 66 14, 70 16 C 74 18, 76 22, 80 26 C 84 30, 86 34, 86 38 C 86 42, 82 44, 82 48 C 82 52, 86 54, 84 58 C 82 62, 78 64, 76 68 C 74 72, 70 74, 66 74 C 62 74, 60 78, 56 78 C 52 78, 50 74, 46 74 C 42 74, 40 78, 36 78 C 32 78, 30 74, 26 72 C 22 70, 20 66, 16 62 C 12 58, 14 54, 14 50 C 14 46, 18 44, 18 40 C 18 36, 14 34, 14 30 C 14 26, 18 24, 20 20 C 22 16, 26 14, 30 14 C 34 14, 36 18, 40 18 C 44 18, 46 14, 50 14 Z" fill="url(#donut-frosting)" />
        <!-- Sprinkles -->
        <rect x="42" y="24" width="4" height="1.8" rx="0.9" fill="#00E5FF" transform="rotate(30 42 24)" />
        <rect x="58" y="22" width="4" height="1.8" rx="0.9" fill="#FFFFFF" transform="rotate(-15 58 22)" />
        <rect x="70" y="32" width="4" height="1.8" rx="0.9" fill="#FFD600" transform="rotate(45 70 32)" />
        <rect x="68" y="48" width="4" height="1.8" rx="0.9" fill="#FFFFFF" transform="rotate(-30 68 48)" />
        <rect x="54" y="62" width="4" height="1.8" rx="0.9" fill="#00E5FF" transform="rotate(20 54 62)" />
        <rect x="36" y="58" width="4" height="1.8" rx="0.9" fill="#FFD600" transform="rotate(60 36 58)" />
        <rect x="24" y="46" width="4" height="1.8" rx="0.9" fill="#FFFFFF" transform="rotate(-40 24 46)" />
        <rect x="28" y="28" width="4" height="1.8" rx="0.9" fill="#00E5FF" transform="rotate(10 28 28)" />
        <!-- Inner hole mask reflection -->
        <circle cx="50" cy="50" r="24" stroke="rgba(255,255,255,0.3)" stroke-width="0.8" />
      </svg>
    </div>

    <!-- 8. Pineapple & Flip-flops - Bottom Right -->
    <div class="absolute left-[5%] top-[42%] rotate-[-20deg] z-20 hover:scale-105 transition-transform duration-300 scale-100 md:scale-125 animate-float-crazy drop-shadow-[0_8px_16px_rgba(255,109,0,0.15)]">
      <svg class="w-22 h-24" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pine-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFD600" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#FF6D00" stop-opacity="0.3"/>
          </linearGradient>
          <linearGradient id="pine-leaves" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#00FFCC" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#00E676" stop-opacity="0.3"/>
          </linearGradient>
          <linearGradient id="sole-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007F" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#00E5FF" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <!-- PINEAPPLE -->
        <!-- Body -->
        <ellipse cx="28" cy="65" rx="14" ry="18" fill="url(#pine-body)" stroke="rgba(255,255,255,0.5)" stroke-width="1.2" />
        <!-- Grid lines -->
        <path d="M 19 56 L 37 74 M 16 63 L 35 81 M 21 49 L 39 67 M 37 56 L 19 74 M 35 63 L 16 81 M 39 49 L 21 67" stroke="#FF9100" stroke-width="1" opacity="0.4" />
        <!-- Leaves -->
        <path d="M 28 49 C 24 40, 26 28, 28 28 C 30 28, 32 40, 28 49 Z" fill="url(#pine-leaves)" />
        <path d="M 28 49 C 20 42, 18 32, 20 32 C 22 32, 25 45, 28 49 Z" fill="url(#pine-leaves)" />
        <path d="M 28 49 C 36 42, 38 32, 36 32 C 34 32, 31 45, 28 49 Z" fill="url(#pine-leaves)" />

        <!-- FLIP-FLOPS -->
        <!-- Left flip-flop -->
        <g transform="translate(48, 55) rotate(15)">
          <path d="M 5 20 C 2 12, 5 2, 10 2 C 15 2, 18 12, 16 20 C 15 25, 16 30, 15 37 C 14 39, 6 39, 5 37 C 4 30, 5 25, 5 20 Z" fill="url(#sole-grad)" stroke="rgba(255,255,255,0.6)" stroke-width="1.2" />
          <path d="M 10 10 L 4 17 M 10 10 L 16 17" stroke="#FFD600" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="10" cy="10" r="1.5" fill="#FFFFFF" />
        </g>
        <!-- Right flip-flop -->
        <g transform="translate(58, 65) rotate(35)">
          <path d="M 5 20 C 2 12, 5 2, 10 2 C 15 2, 18 12, 16 20 C 15 25, 16 30, 15 37 C 14 39, 6 39, 5 37 C 4 30, 5 25, 5 20 Z" fill="url(#sole-grad)" stroke="rgba(255,255,255,0.6)" stroke-width="1.2" />
          <path d="M 10 10 L 4 17 M 10 10 L 16 17" stroke="#FFD600" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="10" cy="10" r="1.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>

    <!-- MAIN HERO CONTENT CARD -->
    <div class="relative z-10 flex flex-col items-center justify-center px-4 w-full max-w-[650px] text-center">
      
      <!-- Welcome Board (Minimalist Transparent Rectangle) -->
      <div 
        class="relative w-full max-w-[320px] min-h-[480px] sm:min-h-[520px] py-12 px-6 sm:px-8 border border-white/80 rounded-xl flex flex-col justify-center items-center text-center transition-all duration-500 hover:scale-[1.0]"
      >
        
        <!-- Card Content Container -->
        <div class="relative z-10 flex flex-col items-center justify-center w-full">
          <h3 
            class="font-['Modak',system-ui] subtitle uppercase text-[25px] text-[#1E1A4D] tracking-[3px] leading-tinght transition-all duration-[1200ms] ease-out transform"
            :class="animateText ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'"
          >
            Acompáñame al
          </h3>
          
          <div class="space-y-1 sm:space-y-3 w-full">
            <!-- Main Pool Party Header -->
            <h1 
              class="font-lobster cumpleañero text-[5rem] m-0 leading-none transition-all duration-700 ease-out transform"
              :class="animateText ? 'scale-100 opacity-100' : 'scale-75 opacity-0'"
            >
              Elmer Fest
            </h1>

            <div class="h-[3px] w-13 sm:w-20 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 mx-auto rounded-full my-1 sm:my-2"></div>


            <!-- Birthday age  animations -->
            <div class="-mt-6 -mb-8 flex flex-wrap justify-center">
              <img 
                src="/fotos/fondo/14.png" 
                alt="14" 
                class="w-48 h-auto object-contain transition-all duration-700 ease-out transform"
              />
            </div>

            <!-- Label below: años -->
            <div 
              class="font-['Modak',system-ui] subtitle uppercase text-[30px] text-white tracking-[3px]  transition-all duration-[1200ms] ease-out transform"
            :class="animateText ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'"
            >
              años
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Scroll Down Indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/95 text-[0.8rem] uppercase tracking-[3px] flex flex-col items-center gap-1 z-20 font-bold font-['Quicksand',sans-serif]">
      <span>Desliza para ver más</span>
      <div class="animate-bounce text-[1.3rem] text-[#FF5E62]">▼</div>
    </div>
  </section>
</template>

<script setup>
import { inject, watch, ref } from 'vue';

const showSplash = inject('showSplash');
const animateText = ref(false);
const isBouncing = ref(false);

const nameText = "14";

// Pre-process name string for staggered letter rendering
const getWordsWithAbsoluteIndices = (text) => {
  let absoluteIndex = 0;
  return text.split(' ').map((word) => {
    const chars = word.split('').map((char) => {
      const obj = { char, index: absoluteIndex };
      absoluteIndex++;
      return obj;
    });
    absoluteIndex++; // space
    return chars;
  });
};

const nameWords = getWordsWithAbsoluteIndices(nameText);

watch(showSplash, (val) => {
  if (!val) {
    // Start layout animations after splash transitions out
    setTimeout(() => {
      animateText.value = true;
    }, 200);
  }
}, { immediate: true });

// Interact with the beach ball when clicked
const bounceBall = () => {
  if (isBouncing.value) return;
  isBouncing.value = true;
  setTimeout(() => {
    isBouncing.value = false;
  }, 1000);
};
</script>

<style scoped>
/* Wave background classes */
.ripple-path-1 {
  animation: rippleAnimation1 7s linear infinite;
  transform: translate3d(0,0,0);
  will-change: transform;
}
.ripple-path-2 {
  animation: rippleAnimation2 9s linear infinite;
  transform: translate3d(0,0,0);
  will-change: transform;
}

@keyframes rippleAnimation1 {
  0% { transform: translate(0, 0); }
  50% { transform: translate(15px, -8px) scaleY(1.03); }
  100% { transform: translate(0, 0); }
}

@keyframes rippleAnimation2 {
  0% { transform: translate(0, 0) scaleY(1.03); }
  50% { transform: translate(-12px, 6px) scaleY(0.97); }
  100% { transform: translate(0, 0) scaleY(1.03); }
}

@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(2deg); }
}
.animate-bob {
  animation: bob 7s ease-in-out infinite;
}

@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(5px, -5px) rotate(-2deg); }
}
.animate-float-slow {
  animation: floatSlow 12s ease-in-out infinite;
}

@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spinSlow 15s linear infinite;
}

@keyframes wobble {
  0%, 100% { transform: rotate(-2deg) scale(1); }
  50% { transform: rotate(2deg) scale(1.02); }
}
.animate-wobble {
  animation: wobble 8s ease-in-out infinite;
}

@keyframes floatCrazy {
  0%, 100% { transform: translate(0, 0) rotate(-20deg); }
  33% { transform: translate(5px, -8px) rotate(-17deg); }
  66% { transform: translate(-5px, -3px) rotate(-23deg); }
}
.animate-float-crazy {
  animation: floatCrazy 10s ease-in-out infinite;
}

@keyframes jump {
  0%, 100% { transform: translateY(0) scale(1) rotate(-15deg); }
  50% { transform: translateY(-8px) scale(0.98, 1.02) rotate(-12deg); }
}
.animate-jump {
  animation: jump 6s ease-in-out infinite;
}

.bg-pool-grid {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 50px 50px;
}

@keyframes shimmerTransform {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(120px, 120px, 0); }
}

.water-shimmer {
  position: absolute;
  top: -120px;
  left: -120px;
  right: -120px;
  bottom: -120px;
  background: linear-gradient(45deg, rgba(255,255,255,0.12) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.12) 75%, transparent 75%, transparent);
  background-size: 120px 120px;
  animation: shimmerTransform 12s linear infinite;
  transform: translate3d(0, 0, 0);
  will-change: transform;
}

.inflatable-raft {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 249, 255, 0.85) 100%);
  box-shadow: 
    0 25px 50px -12px rgba(0, 92, 158, 0.25),
    inset 0 4px 8px rgba(255, 255, 255, 0.7),
    inset 0 -10px 20px rgba(0, 163, 255, 0.05);
  backdrop-filter: blur(10px);
}

.edad {
  font-family: 'Lobster', cursive;
}

.edad span {
  background: linear-gradient(to right, #FF007F, #FF9100, #00E5FF);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(3px 3px 0px #1E1A4D) drop-shadow(5px 5px 12px rgba(30, 26, 77, 0.4));
  letter-spacing: 0.01em;
  display: inline-block;
}

.cumpleañero {
  font-family: 'Shrikhand', system-ui, sans-serif;
  background: linear-gradient(135deg, #c11a00 0%, #d83e26 50%, #d21e02 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  -webkit-text-stroke: 1px #bd0707;
  filter: drop-shadow(0 6px 8px #e4ecf166);
}

.etiqueta-anos {
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  background: linear-gradient(
    135deg,
    #ffffff 0%,
    #e2e7e9 20%,
    #9cb0b5 40%,
    #415257 48%,
    #ffffff 50%,
    #a8bec3 70%,
    #5c6e73 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  -webkit-text-stroke: 1px rgba(92, 110, 115, 0.75);
  filter: 
    drop-shadow(-1px -1px 0px rgba(255, 255, 255, 0.95)) 
    drop-shadow(1.5px 1.5px 0.5px rgba(40, 50, 53, 0.9)) 
    drop-shadow(2px 10px 14px rgba(0, 48, 73, 0.35));
  letter-spacing: 0.1em;
  font-size: 2.2rem;
  line-height: 1;
  margin-top: 0.5rem;
}
@media (max-width: 640px) {
  .etiqueta-anos {
    font-size: 1.8rem;
  }
}

.subtitle {
  text-shadow: 2px 2px 5px #00304973
}
</style>
