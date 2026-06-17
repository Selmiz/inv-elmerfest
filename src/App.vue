<template>
  <HeaderMenu v-if="!showSplash" />
  
  <!-- Fixed Background Image -->
  <div class="fixed-pool-bg"></div>

  <div class="main-scroll-container relative z-10 h-screen mt-0 scroll-smooth snap-y snap-mandatory md:snap-none scroll-pt-16 md:scroll-pt-20" :class="showSplash ? 'overflow-hidden' : 'overflow-y-auto'">
    <HeroSection id="inicio" class="snap-start" />
    <RecepcionDetails id="recepcion" class="snap-start" />
    <CountdownTimer id="contador" class="snap-start" />
    <DressCode id="vestimenta" class="snap-start" />
    <RegaloSection id="regalo" class="snap-start" />
    <RSVPForm id="asistencia" class="snap-start" />
    <EsperamosSection id="esperamos" class="snap-start" />
    <ScrollToTop />

    <!-- Pool Party Splash Screen Entrance (Simulation of a plunge/chapuzon) -->
    <transition name="fade-overlay">
      <div v-if="showSplash" class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#00A3FF] overflow-hidden select-none transform-gpu will-change-transform">
        
        <!-- Pool Water Background with Ripples -->
        <div class="absolute inset-0 bg-[#00d1ff] transition-all duration-1000" :class="{ 'bg-[#005c9e] scale-105': isSplashing }">
          <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pool-ripples" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M 0 60 Q 30 40, 60 60 T 120 60" fill="none" stroke="white" stroke-width="2" opacity="0.3" class="ripple-path-1" />
                <path d="M 0 90 Q 30 70, 60 90 T 120 90" fill="none" stroke="white" stroke-width="2" opacity="0.2" class="ripple-path-2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pool-ripples)" />
          </svg>
        </div>

        <!-- Pool Deck Border (Top/Bottom wood style) -->
        <div class="absolute top-0 left-0 right-0 h-10 bg-[#e0a96d] border-b-2 border-[#8f5e3b] shadow-md z-10 transform-gpu will-change-transform"></div>
        <div class="absolute bottom-0 left-0 right-0 h-10 bg-[#e0a96d] border-t-2 border-[#8f5e3b] shadow-md z-10 transform-gpu will-change-transform"></div>

        <!-- DECORATIVE POOL ELEMENTS (SVGs) -->
        
        <!-- 1. Palmera Washingtonia - Top Right -->
        <svg class="w-44 h-44 absolute right-[-20px] top-[20px] drop-shadow-2xl opacity-90 z-40 transition-transform duration-1000 animate-bob" :class="{ 'translate-x-12 -translate-y-12': isSplashing }" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Trunk (thick, fibrous, Washingtonia style with skirt texture) -->
          <path d="M 58 115 L 62 115 L 61 70 L 59 70 Z" fill="#7A5335" />
          <!-- Thatch Skirt (typical of Washingtonia palm trunks, dead hanging fronds) -->
          <path d="M 54 70 L 66 70 L 68 85 L 52 85 Z" fill="#8C6D53" />
          <path d="M 52 80 L 68 80 L 70 98 L 50 98 Z" fill="#6E5039" />
          
          <!-- Fan-shaped Leaves (Crown of fan fronds) -->
          <!-- Leaf 1 (Top Center Fan) -->
          <path d="M 60 65 L 60 20 C 50 15, 45 25, 45 35 L 60 65" fill="#2D6A4F" />
          <path d="M 60 65 L 50 22 C 43 28, 48 38, 60 65" fill="#40916C" />
          
          <!-- Leaf 2 (Top Right Fan) -->
          <path d="M 60 65 L 85 30 C 90 40, 80 50, 75 55 L 60 65" fill="#2D6A4F" />
          <path d="M 60 65 L 90 42 C 92 52, 80 58, 60 65" fill="#40916C" />
          
          <!-- Leaf 3 (Top Left Fan) -->
          <path d="M 60 65 L 35 30 C 30 40, 40 50, 45 55 L 60 65" fill="#1B4332" />
          <path d="M 60 65 L 30 42 C 28 52, 40 58, 60 65" fill="#2D6A4F" />

          <!-- Leaf 4 (Right Fan) -->
          <path d="M 60 65 L 100 60 C 100 70, 88 75, 78 72 L 60 65" fill="#40916C" />
          <path d="M 60 65 L 95 72 C 92 80, 80 82, 60 65" fill="#52B788" />

          <!-- Leaf 5 (Left Fan) -->
          <path d="M 60 65 L 20 60 C 20 70, 32 75, 42 72 L 60 65" fill="#1B4332" />
          <path d="M 60 65 L 25 72 C 28 80, 40 82, 60 65" fill="#2D6A4F" />
          
          <!-- Leaf 6 (Bottom Right Hanging) -->
          <path d="M 60 65 L 85 85 C 80 92, 72 88, 68 80 L 60 65" fill="#52B788" />
          
          <!-- Leaf 7 (Bottom Left Hanging) -->
          <path d="M 60 65 L 35 85 C 40 92, 48 88, 52 80 L 60 65" fill="#2D6A4F" />
          
          <!-- Center Crown Detail (fibers) -->
          <circle cx="60" cy="65" r="5" fill="#1B4332" />
        </svg>

        <!-- 2. Beach Ball (Pelota Playera) - Top Left -->
        <svg class="w-20 h-20 absolute left-[5%] top-[38%] animate-bob shadow-lg rounded-full z-40 transition-transform duration-1000" :class="{ '-translate-x-16 -translate-y-16 scale-90': isSplashing }" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="#FFF"/>
          <path d="M50 50 L 15 20 A 48 48 0 0 1 50 2 Z" fill="#FFD25E"/>
          <path d="M50 50 L 50 2 A 48 48 0 0 1 85 20 Z" fill="#FF5E62"/>
          <path d="M50 50 L 85 20 A 48 48 0 0 1 98 50 Z" fill="#FFFFFF"/>
          <path d="M50 50 L 98 50 A 48 48 0 0 1 85 80 Z" fill="#00A3FF"/>
          <path d="M50 50 L 85 80 A 48 48 0 0 1 50 98 Z" fill="#00E676"/>
          <path d="M50 50 L 50 98 A 48 48 0 0 1 15 80 Z" fill="#FFFFFF"/>
          <path d="M50 50 L 15 80 A 48 48 0 0 1 2 50 Z" fill="#FFD25E"/>
          <path d="M50 50 L 2 50 A 48 48 0 0 1 15 20 Z" fill="#FFFFFF"/>
          <circle cx="50" cy="50" r="10" fill="#FFFFFF" stroke="#ECEFF1" stroke-width="1"/>
          
          <defs>
            <radialGradient id="ball-grad-splash" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stop-color="white" stop-opacity="0.6"/>
              <stop offset="60%" stop-color="transparent" stop-opacity="0"/>
              <stop offset="100%" stop-color="black" stop-opacity="0.4"/>
            </radialGradient>
          </defs>
        </svg>

        <!-- 3. Flip Flops (Chanclas) - Bottom Middle -->
        <div class="absolute right-[6%] bottom-[5%] rotate-[10deg] flex gap-2 z-40 transition-transform duration-1000" :class="{ 'translate-y-20 scale-75': isSplashing }">
          <!-- Left flip-flop -->
          <svg class="w-10 h-20 drop-shadow-md" viewBox="0 0 40 80">
            <path d="M 8 40 C 4 25, 10 4, 20 4 C 30 4, 36 25, 32 40 C 30 50, 32 60, 30 74 C 28 78, 12 78, 10 74 C 8 60, 10 50, 8 40 Z" fill="#312C85"/>
            <path d="M 20 20 L 8 35 M 20 20 L 32 35" stroke="#FF5E62" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="20" cy="20" r="3" fill="#193CB8"/>
          </svg>
          <!-- Right flip-flop -->
          <svg class="w-10 h-20 drop-shadow-md rotate-[10deg]" viewBox="0 0 40 80">
            <path d="M 8 40 C 4 25, 8 20, 10 14 C 12 4, 28 4, 32 25 C 36 40, 32 50, 32 60 C 32 74, 28 78, 10 78 C 8 74, 10 60, 8 40 Z" fill="#312C85"/>
            <path d="M 20 20 L 8 35 M 20 20 L 32 35" stroke="#FF5E62" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="20" cy="20" r="3" fill="#193CB8"/>
          </svg>
        </div>

        <!-- 4. Swim Shorts (Short) - Top Center -->
        <svg class="w-20 h-20 absolute left-[40%] top-[5%] animate-float-slow drop-shadow-md z-40 transition-transform duration-1000" :class="{ '-translate-y-20 scale-75': isSplashing }" viewBox="0 0 60 60">
          <path d="M 10 12 L 50 12 C 51 22, 51 32, 52 42 L 32 42 L 30 24 L 28 42 L 8 42 C 9 32, 9 22, 10 12 Z" fill="#4CAF50"/>
          <rect x="10" y="12" width="40" height="5" fill="#388E3C" rx="1"/>
          <path d="M 27 15 Q 26 22 22 22 M 33 15 Q 34 22 38 22" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M 15 22 Q 18 20 20 23" stroke="white" stroke-width="1.5" opacity="0.6" fill="none"/>
          <path d="M 40 28 Q 43 26 45 29" stroke="white" stroke-width="1.5" opacity="0.6" fill="none"/>
        </svg>

        <!-- 5. Bikini - Top Left Corner -->
        <div class="absolute left-[5%] top-[7%] rotate-[-15deg] animate-bob flex flex-col gap-2.5 z-40 transition-transform duration-1000" :class="{ '-translate-x-16 -translate-y-16 scale-75': isSplashing }">
          <!-- Bikini Top -->
          <svg class="w-14 h-8 drop-shadow-sm" viewBox="0 0 60 30">
            <path d="M 12 18 C 12 6, 25 6, 25 18 C 25 24, 12 24, 12 18 Z" fill="#FF5E62"/>
            <path d="M 35 18 C 35 6, 48 6, 48 18 C 48 24, 35 24, 35 18 Z" fill="#FF5E62"/>
            <path d="M 5 18 L 12 18 M 25 18 L 35 18 M 48 18 L 55 18" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M 18.5 6 L 18.5 2 M 41.5 6 L 41.5 2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <!-- Bikini Bottom -->
          <svg class="w-14 h-8 drop-shadow-sm" viewBox="0 0 60 30">
            <path d="M 10 5 L 50 5 C 44 15, 38 25, 30 25 C 22 25, 16 15, 10 5 Z" fill="#FF5E62"/>
            <path d="M 10 5 Q 5 2 2 5 M 50 5 Q 55 2 58 5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none"/>
          </svg>
        </div>

        <!-- 6. Watermelon (Fruta) - Bottom Left-Center -->
        <svg class="w-20 h-20 absolute left-[40%] bottom-[6%] animate-float-slow drop-shadow-md rotate-[-25deg] z-40 transition-transform duration-1000" :class="{ '-translate-x-10 translate-y-16': isSplashing }" viewBox="0 0 50 50">
          <path d="M 5 25 A 20 20 0 0 0 45 25 Z" fill="#2E7D32"/>
          <path d="M 7 25 A 18 18 0 0 0 43 25 Z" fill="#FFFFFF"/>
          <path d="M 9 25 A 16 16 0 0 0 41 25 Z" fill="#FF5E62"/>
          <circle cx="18" cy="30" r="1.5" fill="#212121"/>
          <circle cx="25" cy="34" r="1.5" fill="#212121"/>
          <circle cx="32" cy="30" r="1.5" fill="#212121"/>
        </svg>

        <!-- 7. Pineapple (Fruta) - Bottom Left Corner -->
        <svg class="w-15 h-20 absolute left-[5%] bottom-[5%] animate-bob drop-shadow-md rotate-[-20deg] z-40 transition-transform duration-1000" :class="{ '-translate-x-16 translate-y-16': isSplashing }" viewBox="0 0 40 60">
          <ellipse cx="20" cy="38" rx="15" ry="18" fill="#FFD25E"/>
          <path d="M 10 30 L 30 46 M 7 36 L 27 52 M 13 24 L 33 40 M 30 30 L 10 46 M 33 36 L 13 52 M 27 24 L 7 40" stroke="#E65100" stroke-width="1.2" opacity="0.6"/>
          <path d="M 20 22 C 16 14, 18 2, 20 2 C 22 2, 24 14, 20 22 Z" fill="#4CAF50"/>
          <path d="M 20 22 C 12 16, 10 6, 12 6 C 14 6, 17 18, 20 22 Z" fill="#388E3C"/>
          <path d="M 20 22 C 28 16, 30 6, 28 6 C 26 6, 23 18, 20 22 Z" fill="#388E3C"/>
        </svg>

        <!-- 8. Exotic Drink (Bebida Exótica) - Bottom Right -->
        <svg class="w-16 h-20 absolute right-[3%] bottom-[28%] drop-shadow-lg rotate-[-5deg] z-40 transition-transform duration-1000 animate-bob" :class="{ 'translate-x-20 translate-y-12': isSplashing }" viewBox="0 0 50 70">
          <path d="M 18 10 L 32 10 Q 35 25 35 35 Q 35 50 25 55 Q 15 50 15 35 Q 15 25 18 10 Z" fill="url(#drink-grad-splash)"/>
          <path d="M 23 55 L 23 62 L 18 62 L 18 65 L 32 65 L 32 62 L 27 62 L 27 55 Z" fill="rgba(255,255,255,0.7)" stroke="rgba(255,255,255,0.4)" stroke-width="0.5"/>
          <defs>
            <linearGradient id="drink-grad-splash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FF5E62"/>
              <stop offset="60%" stop-color="#FFD25E"/>
              <stop offset="100%" stop-color="#FF9800"/>
            </linearGradient>
          </defs>
          <line x1="22" y1="45" x2="10" y2="2" stroke="#00E676" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M 28 8 A 6 6 0 0 1 38 14" stroke="#FFA726" stroke-width="3" fill="none" stroke-linecap="round"/>
          <circle cx="33" cy="11" r="3" fill="#FFE082"/>
          <path d="M 12 18 L 18 8 L 32 18 Z" fill="#00D1FF" opacity="0.9"/>
        </svg>

        <!-- 9. Floating Beer Mug - Left Middle -->
        <svg class="w-16 h-20 absolute left-[4%] bottom-[28%] drop-shadow-lg rotate-[15deg] z-40 transition-transform duration-1000 animate-float-slow" :class="{ '-translate-x-20 translate-y-12': isSplashing }" viewBox="0 0 50 60">
          <path d="M 33 22 C 43 22, 43 42, 33 42" stroke="#FFD25E" stroke-width="4.5" fill="none" stroke-linecap="round" />
          <path d="M 33 22 C 43 22, 43 42, 33 42" stroke="#FF9800" stroke-width="1.5" fill="none" stroke-linecap="round" />
          <rect x="10" y="17" width="24" height="35" rx="5" fill="#FFB300" stroke="#F57C00" stroke-width="2" />
          <rect x="15" y="20" width="4" height="29" rx="2" fill="#FFE082" opacity="0.6" />
          <rect x="23" y="20" width="4" height="29" rx="2" fill="#FFE082" opacity="0.6" />
          <path d="M 7 17 Q 10 9 16 12 Q 22 6 28 12 Q 36 9 37 17 Z" fill="#FFFFFF" />
          <circle cx="14" cy="15" r="3" fill="#FFFFFF" />
          <circle cx="22" cy="11" r="4" fill="#FFFFFF" />
          <circle cx="30" cy="13" r="3.5" fill="#FFFFFF" />
        </svg>

        <!-- 10. Floating Lifesaver - Middle Right (Mobile Only) -->
        <div class="block md:hidden absolute right-[4%] top-[38%] w-20 h-20 animate-bob drop-shadow-lg z-40 transition-transform duration-1000" :class="{ 'translate-x-16': isSplashing }">
          <svg viewBox="0 0 100 100" class="w-full h-full">
            <!-- Main lifesaver ring -->
            <circle cx="50" cy="50" r="40" fill="none" stroke="#C6185C" stroke-width="18" />
            <!-- White stripes/segments -->
            <path d="M 50 10 A 40 40 0 0 1 78.28 21.72 L 67.68 32.32 A 25 25 0 0 0 50 25 Z" fill="#FFFFFF" />
            <path d="M 90 50 A 40 40 0 0 1 78.28 78.28 L 67.68 67.68 A 25 25 0 0 0 75 50 Z" fill="#FFFFFF" opacity="0.95" />
            <path d="M 50 90 A 40 40 0 0 1 21.72 78.28 L 32.32 67.68 A 25 25 0 0 0 50 75 Z" fill="#FFFFFF" />
            <path d="M 10 50 A 40 40 0 0 1 21.72 21.72 L 32.32 32.32 A 25 25 0 0 0 25 50 Z" fill="#FFFFFF" opacity="0.95" />
            <!-- Inner boundary shadows / highlight ring -->
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
            <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(0,0,0,0.15)" stroke-width="2" />
            <!-- Hollow middle -->
            <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" />
          </svg>
        </div>

        <!-- Splash Card / Welcoming Interface (simulating a rectangular pool) -->
        <div class="relative z-30 flex flex-col items-center justify-center p-6 text-center max-w-[90vw] transition-all duration-700" :class="{ 'scale-75 opacity-0 pointer-events-none': isSplashing }">
          
          <!-- Pool Container -->
          <div class="relative w-full max-w-[420px] bg-gradient-to-b from-[#00b4d8] via-[#0077b6] to-[#003049] border-[16px] border-[#f8fafc] rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.3),inset_0_12px_24px_rgba(0,0,0,0.4),0_0_0_4px_#cbd5e1] px-6 py-10 flex flex-col items-center overflow-hidden">
    

            <!-- Pool Tile Waterline (Blue waterline tile detailing just below coping) -->
            <div class="absolute inset-0 border-[4px] border-[#0096c7] opacity-60 rounded-[14px] pointer-events-none z-10"></div>

            <!-- Pool Floor Tile Grid -->
            <div class="absolute inset-0 bg-pool-grid opacity-25 mix-blend-overlay pointer-events-none"></div>     

            <!-- Pool Ladder SVG (Stretching into the water) -->
            <div class="absolute top-0 right-10 z-20 pointer-events-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
              <svg width="40" height="85" viewBox="0 0 40 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Steel handrails with shiny metallic gradient effect -->
                <path d="M10 -5 C10 15, 6 25, 6 38 L6 80" stroke="#f1f5f9" stroke-width="4.5" stroke-linecap="round" />
                <path d="M10 -5 C10 15, 6 25, 6 38 L6 80" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />
                
                <path d="M30 -5 C30 15, 34 25, 34 38 L34 80" stroke="#f1f5f9" stroke-width="4.5" stroke-linecap="round" />
                <path d="M30 -5 C30 15, 34 25, 34 38 L34 80" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />
                
                <!-- Ladder Steps -->
                <line x1="6" y1="46" x2="34" y2="46" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
                <line x1="6" y1="46" x2="34" y2="46" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />
                
                <line x1="6" y1="62" x2="34" y2="62" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
                <line x1="6" y1="62" x2="34" y2="62" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </div>

            <!-- Inflatable Raft Container (Holds the invitation card text floating on the water) -->
            <div class="inflatable-raft relative z-10 w-full rounded-[24px] p-6 flex flex-col items-center border border-white/40">
              
              <!-- Floating Beach Ball inside the raft -->
              <div class="w-16 h-16 bg-transparent flex items-center justify-center mb-4 animate-spin-slow pointer-events-none drop-shadow-md">
                <svg class="w-full h-full rounded-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="48" fill="#FFF"/>
                  <path d="M50 50 L 15 20 A 48 48 0 0 1 50 2 Z" fill="#FFD25E"/>
                  <path d="M50 50 L 50 2 A 48 48 0 0 1 85 20 Z" fill="#FF5E62"/>
                  <path d="M50 50 L 85 20 A 48 48 0 0 1 98 50 Z" fill="#155DFC"/>
                  <path d="M50 50 L 98 50 A 48 48 0 0 1 85 80 Z" fill="#00A3FF"/>
                  <path d="M50 50 L 85 80 A 48 48 0 0 1 50 98 Z" fill="#00E676"/>
                  <path d="M50 50 L 50 98 A 48 48 0 0 1 15 80 Z" fill="#E61876"/>
                  <path d="M50 50 L 15 80 A 48 48 0 0 1 2 50 Z" fill="#FFD25E"/>
                  <path d="M50 50 L 2 50 A 48 48 0 0 1 15 20 Z" fill="#9AE630"/>
                  <circle cx="50" cy="50" r="10" fill="#FFFFFF" stroke="#ECEFF1" stroke-width="1"/>
                </svg>
              </div>
              
              <h2 class="font-['Montserrat',sans-serif] text-[#005c9e] text-xs tracking-[1px] uppercase mb-2 font-bold">
                ¡Estás Invitado a la
              </h2>
              <h1 class="font-lobster text-5xl md:text-5xl bg-gradient-to-r from-[#FF007F] via-[#FF9100] to-[#00E5FF] bg-clip-text text-transparent mb-3 leading-none drop-shadow-[0_2px_4px_rgba(255,94,98,0.25)]">
                Pool Party!
              </h1>
              
              <p class="font-['Quicksand',sans-serif] text-[#005c9e] text-sm font-semibold max-w-[250px] mb-6 leading-relaxed">
                Prepárate para la diversión, el agua y la fiesta.
              </p>

              <div class="h-[4px] w-16 bg-[#00d1ff]/20 mb-6"></div>
              
              <!-- Enter Button (Chapuzon) -->
              <button @click="enterInvitation" class="enter-btn group relative px-8 py-4 bg-[#FF8904] text-white rounded-full font-bold uppercase tracking-[2px] text-xs transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_6px_20px_rgba(255,94,98,0.4)] overflow-hidden">
                <span class="relative z-10 flex items-center gap-2">
                  <span>Entrar</span>
                  <span class="animate-bounce">💦</span>
                </span>
                <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
              
              <p class="text-[#312C85] text-[9px] uppercase tracking-[2px] mt-5 animate-pulse font-bold">
                ¡Haz clic para darte un chapuzón!
              </p>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>

  <!-- Global Background Music (Here Comes The Sun) -->
  <audio 
    ref="audioRef" 
    loop 
    preload="auto" 
    playsinline 
    webkit-playsinline
  >
    <source src="/Music/MJ-chicago.mp3" type="audio/mpeg">
  </audio>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import HeaderMenu from './components/HeaderMenu.vue'
import HeroSection from './components/HeroSection.vue'
import RecepcionDetails from './components/RecepcionDetails.vue'
import DressCode from './components/DressCode.vue'
import CountdownTimer from './components/CountdownTimer.vue'
import RegaloSection from './components/RegaloSection.vue'
import RSVPForm from './components/RSVPForm.vue'
import EsperamosSection from './components/EsperamosSection.vue'
import ScrollToTop from './components/ScrollToTop.vue'

// Audio Management Logic
const audioRef = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const showSplash = ref(true);
const isSplashing = ref(false);
const bubbles = ref([]);


// Synthesized Splash Sound using Web Audio API (100% Offline/No assets needed)
const playSplashSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // 1. Initial surface impact (Slap/Thud)
    const impactOsc = ctx.createOscillator();
    const impactGain = ctx.createGain();
    impactOsc.type = 'triangle';
    impactOsc.frequency.setValueAtTime(250, now);
    impactOsc.frequency.exponentialRampToValueAtTime(50, now + 0.18);
    impactGain.gain.setValueAtTime(0.8, now);
    impactGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    impactOsc.connect(impactGain);
    impactGain.connect(ctx.destination);
    impactOsc.start(now);
    impactOsc.stop(now + 0.25);

    // 2. Large water displacement spray (White noise with bandpass sweeps)
    const bufferSize = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.Q.setValueAtTime(3.0, now);
    noiseFilter.frequency.setValueAtTime(1200, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(220, now + 0.8);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, now);
    noiseGain.gain.setValueAtTime(0.6, now + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);
    
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    noiseSource.start(now);
    noiseSource.stop(now + 1.3);

    // 3. Bubbling and gurgling (Multiple rising bubble sound effects)
    const numBubbles = 15;
    for (let i = 0; i < numBubbles; i++) {
      const bubbleStart = now + 0.05 + Math.random() * 0.75;
      const bubbleDuration = 0.05 + Math.random() * 0.08;
      
      const bOsc = ctx.createOscillator();
      const bGain = ctx.createGain();
      
      bOsc.type = 'sine';
      
      const startFreq = 180 + Math.random() * 250;
      const endFreq = startFreq * (2.2 + Math.random() * 1.3);
      
      bOsc.frequency.setValueAtTime(startFreq, bubbleStart);
      bOsc.frequency.exponentialRampToValueAtTime(endFreq, bubbleStart + bubbleDuration);
      
      bGain.gain.setValueAtTime(0.0, bubbleStart);
      bGain.gain.linearRampToValueAtTime(0.15, bubbleStart + 0.008);
      bGain.gain.exponentialRampToValueAtTime(0.001, bubbleStart + bubbleDuration);
      
      bOsc.connect(bGain);
      bGain.connect(ctx.destination);
      
      bOsc.start(bubbleStart);
      bOsc.stop(bubbleStart + bubbleDuration + 0.02);
    }

    // 4. Underwater deep rumble/turbulence (Lowpass filtered noise)
    const rumbleSource = ctx.createBufferSource();
    rumbleSource.buffer = buffer;
    
    const rumbleFilter = ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.setValueAtTime(95, now);
    
    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.0, now);
    rumbleGain.gain.linearRampToValueAtTime(0.7, now + 0.12);
    rumbleGain.gain.exponentialRampToValueAtTime(0.005, now + 1.4);
    
    rumbleSource.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(ctx.destination);
    
    rumbleSource.start(now);
    rumbleSource.stop(now + 1.5);

  } catch (err) {
    console.warn("Could not play synthesized audio:", err);
  }
};

const enterInvitation = () => {
  // Trigger synthesized audio splash
  playSplashSound();
  isSplashing.value = true;

  // Play background music immediately inside user gesture to avoid mobile autoplay block
  if (audioRef.value) {
    audioRef.value.currentTime = 0;
    const playPromise = audioRef.value.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isPlaying.value = true;
        })
        .catch(e => {
          console.log("Audio play blocked by browser policy:", e);
        });
    } else {
      // Fallback for older browsers
      isPlaying.value = true;
    }
  }

  // Let the immersion bubble animation complete before hiding the splash screen
  // Always close splash screen regardless of audio success
  setTimeout(() => {
    showSplash.value = false;
  }, 1400); // Transitions after 1.4 seconds of dive
};

provide('showSplash', showSplash);

provide('audioState', {
  audioRef,
  isPlaying,
  isMuted,
  togglePlay: () => {
    if (!audioRef.value) return;
    if (isPlaying.value) {
      audioRef.value.pause();
    } else {
      audioRef.value.play();
    }
    isPlaying.value = !isPlaying.value;
  },
  toggleMute: () => {
    if (!audioRef.value) return;
    isMuted.value = !isMuted.value;
    audioRef.value.muted = isMuted.value;
  }
});
</script>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* CSS Animations for Water Ripples */
.ripple-path-1 {
  animation: rippleAnimation1 8s linear infinite;
  transform: translate3d(0,0,0);
  will-change: transform;
}
.ripple-path-2 {
  animation: rippleAnimation2 10s linear infinite;
  transform: translate3d(0,0,0);
  will-change: transform;
}

@keyframes rippleAnimation1 {
  0% { transform: translate(0, 0); }
  50% { transform: translate(12px, -6px) scaleY(1.05); }
  100% { transform: translate(0, 0); }
}

@keyframes rippleAnimation2 {
  0% { transform: translate(0, 0) scaleY(1.05); }
  50% { transform: translate(-15px, 8px) scaleY(0.95); }
  100% { transform: translate(0, 0) scaleY(1.05); }
}

/* Bobbing and floating effects for pool objects */
@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(4deg); }
}
.animate-bob {
  animation: bob 4s ease-in-out infinite;
}

@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(10px, -10px) rotate(-4deg); }
}
.animate-float-slow {
  animation: floatSlow 6.5s ease-in-out infinite;
}

@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spinSlow 12s linear infinite;
}

/* Expanding Circular Waves (Splash Effect) */
.splash-wave-1 {
  animation: splashWaveAnim 1.4s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
}
.splash-wave-2 {
  animation: splashWaveAnim 1.4s cubic-bezier(0.1, 0.8, 0.3, 1) 0.15s forwards;
}
.splash-wave-3 {
  animation: splashWaveAnim 1.4s cubic-bezier(0.1, 0.8, 0.3, 1) 0.3s forwards;
}

@keyframes splashWaveAnim {
  0% {
    r: 0%;
    stroke-width: 15px;
    opacity: 0.9;
  }
  100% {
    r: 90%;
    stroke-width: 1px;
    opacity: 0;
  }
}


/* Fade Overlay for Splash Out */
.fade-overlay-leave-active {
  transition: opacity 0.8s ease-out, filter 0.8s ease-out;
}
.fade-overlay-leave-to {
  opacity: 0;
  filter: blur(15px);
}

/* Pool card simulation styles */
.bg-pool-grid {
  background-size: 24px 24px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
}

.water-shimmer {
  background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.2) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(255,255,255,0.15) 0%, transparent 60%);
  animation: shimmer 8s ease-in-out infinite alternate;
}

@keyframes shimmer {
  0% { opacity: 0.35; }
  50% { opacity: 0.55; }
  100% { opacity: 0.35; }
}

.inflatable-raft {
  background: linear-gradient(to right, 
    rgba(255, 255, 255, 0.94) 0%, 
    rgba(240, 249, 255, 0.84) 12%, 
    rgba(255, 255, 255, 0.94) 25%, 
    rgba(224, 242, 254, 0.84) 37%, 
    rgba(255, 255, 255, 0.94) 50%, 
    rgba(224, 242, 254, 0.84) 62%, 
    rgba(255, 255, 255, 0.94) 75%, 
    rgba(240, 249, 255, 0.84) 87%, 
    rgba(255, 255, 255, 0.94) 100%
  );
  box-shadow: 
    inset 0 4px 10px rgba(255, 255, 255, 0.85),
    inset 0 -4px 10px rgba(0, 0, 0, 0.08),
    0 12px 28px rgba(0, 77, 153, 0.28);
}

.fixed-pool-bg {
  position: fixed;
  top: -10dvh;
  left: 0;
  width: 100vw;
  height: 120dvh;
  z-index: 0;
  pointer-events: none;
  background-image: url('/fotos/fondo/water1.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transform: translate3d(0, 0, 0);
  -webkit-transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  will-change: transform;
}
</style>
