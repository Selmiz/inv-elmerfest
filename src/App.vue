<template>
  <HeaderMenu />
  <div class="main-scroll-container h-screen mt-0 overflow-y-auto scroll-smooth snap-y snap-mandatory md:snap-none scroll-pt-16 md:scroll-pt-20">
    <HeroSection id="inicio" class="snap-start" />
    <CountdownTimer class="snap-start" />
    <OurStory id="historia" class="snap-start" />
    <ParentsSection class="snap-start" />
    <Padrinos id="familiares" class="snap-start" />
    <EventDetails class="snap-start" />
    <RecepcionDetails class="snap-start" />
    <RegaloSection id="regalo" class="snap-start" />
    <HotelesRec class="snap-start" />
    <RSVPForm id="asistencia" class="snap-start" />
    <MainFooter />
    <ScrollToTop />

    <!-- Professional Entrance Bridge (100% Reliable Audio Solution) -->
    <transition name="fade-overlay">
      <div v-if="showSplash" class="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d173d] overflow-hidden">
        <!-- Background texture (Responsive for mobile & desktop) -->
        <div class="absolute inset-0 bg-[url('/fotos/fondo/portada-mv.png')] md:bg-[url('/fotos/fondo/portada.png')] bg-cover bg-center "></div>
        <div class="absolute inset-0 bg-[#1F7A55]/50 backdrop-blur-none"></div>
        
        <!-- Envelope Wrapper -->
        <div class="envelope-wrapper select-none z-[10000]">
          <div class="envelope" :class="{ 'is-open': envelopeOpened }">
            <!-- Back of the envelope (base background) -->
            <div class="envelope-back"></div>
            
            <!-- Invitation Card (inside the envelope, slides up) -->
            <div class="invitation-card bg-white text-[#012C22]">
              <!-- Graduation Cap Icon -->
              <div class="mb-4 flex justify-center scale-95">
                <svg class="w-12 h-12 text-[#6b0c2a] opacity-90 drop-shadow-sm animate-pulse" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 22L32 12l26 10-26 10z" stroke-width="1.8" />
                  <path d="M14 25.2V39c0 5 8 9 18 9s18-4 18-9V25.2" stroke-width="1.8" />
                  <path d="M50 22v13" stroke-width="1.8" />
                  <circle cx="50" cy="36" r="2" fill="currentColor" />
                </svg>
              </div>
              <h2 class="font-['Gelasio',serif] text-[#6b0c2a] text-[10px] md:text-xs tracking-[2.5px] md:tracking-[3px] uppercase mb-2 opacity-90 text-center font-semibold">
                Están Invitados a Celebrar
              </h2>
              <h1 class="font-['Imperial_Script',cursive] text-4xl md:text-6xl text-[#1E1A4D] mb-2 md:mb-3 drop-shadow-sm text-center">
                Mi Graduación
              </h1>
              
              <div class="h-[1px] w-16 bg-[#6b0c2a]/20 mx-auto mb-4"></div>
              
              <button @click="enterInvitation" class="group relative mx-auto flex items-center justify-center px-8 py-3.5 bg-[#7a0f33] text-[#FFF1F2] rounded-full font-bold uppercase tracking-[3px] text-[10px] md:text-xs transition-all duration-500 hover:scale-105 active:scale-95 shadow-md overflow-hidden">
                <span class="relative z-10 pl-[3px]">Entrar</span>
                <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
              
              <p class="text-[#6b0c2a]/90 text-[8px] md:text-[10px] uppercase tracking-[2px] mt-4 animate-pulse font-light text-center">
                Bienvenido
              </p>
            </div>
            
            <!-- Pocket Parts (Front of the envelope, covering the card) -->
            <div class="pocket-left"></div>
            <div class="pocket-right"></div>
            <div class="pocket-front"></div>
            
            <!-- Flap (Folds on top of everything) -->
            <div class="flap"></div>
            
            <!-- Wax Seal (Centered on the closed flap tip) -->
            <div class="wax-seal"></div>
          </div>
        </div>
      </div>
    </transition>
  </div>

  <!-- Global Audio Element -->
  <audio 
    ref="audioRef" 
    loop 
    preload="auto" 
    playsinline 
    webkit-playsinline
  >
    <source src="/Music/TheBeatles-HereComesTheSun.mp3" type="audio/mpeg">
  </audio>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import HeaderMenu from './components/HeaderMenu.vue'
import HeroSection from './components/HeroSection.vue'
import CountdownTimer from './components/CountdownTimer.vue'
import OurStory from './components/OurStory.vue'
import ParentsSection from './components/ParentsSection.vue'
import RecepcionDetails from './components/RecepcionDetails.vue'
import RegaloSection from './components/RegaloSection.vue'
import RSVPForm from './components/RSVPForm.vue'
import MainFooter from './components/MainFooter.vue'
import ScrollToTop from './components/ScrollToTop.vue'

// Audio Management Logic
const audioRef = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const showSplash = ref(true);

// Envelope Opening Logic
const envelopeOpened = ref(false);

onMounted(() => {
  setTimeout(() => {
    envelopeOpened.value = true;
  }, 3000); // Opens 2 seconds after page loads (allowing entrance animation to finish)
});

const enterInvitation = () => {
  if (audioRef.value) {
    audioRef.value.currentTime = 0;
    audioRef.value.play()
      .then(() => {
        isPlaying.value = true;
        showSplash.value = false;
      })
      .catch(e => {
        console.log("Audio block persisted:", e);
        showSplash.value = false;
      });
  } else {
    showSplash.value = false;
  }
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

<style>
/* Envelope Animation Styles */
.envelope-wrapper {
  position: relative;
  width: 300px;
  height: 230px;
  perspective: 1000px;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.4));
  margin-top: 50px; /* Pushes envelope down to leave space for the card on mobile */
  transition: all 0.5s ease;
  animation: envelopeEntrance 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes envelopeEntrance {
  0% {
    transform: translateY(70vh) rotate(6deg) scale(0.85);
    opacity: 0;
  }
  35% {
    transform: translateY(40vh) rotate(4deg) scale(0.9);
    opacity: 0;
  }
  100% {
    transform: translateY(0) rotate(0deg) scale(1);
    opacity: 1;
  }
}

@media (min-width: 480px) {
  .envelope-wrapper {
    width: 420px;
    height: 250px;
    margin-top: 150px; /* Pushes down further on desktop */
  }
}

.envelope {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 1s ease;
}

.envelope-back {
  position: absolute;
  inset: 0;
  background: #012C22;
  border-radius: 12px;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 0 20px rgba(0,0,0,0.3);
}

/* Invitation Card (slides up out of envelope) */
.invitation-card {
  position: absolute;
  bottom: 8px;
  left: 5%;
  width: 90%;
  height: 115%; /* Slightly shorter to fit all viewports */
  background: #ffffff;
  border-radius: 10px;
  padding: 12px 16px; /* Extra breathing room for text on small viewports */
  border: 1px solid #dfc776; /* Gold borders */
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  transition: transform 2.2s cubic-bezier(0.25, 1, 0.5, 1), opacity 1.8s ease;
  transition-delay: 1.2s;
  transform: translateY(60%);
  opacity: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

@media (min-width: 480px) {
  .invitation-card {
    padding: 24px 30px;
  }
}

.envelope.is-open .invitation-card {
  transform: translateY(-45%); /* Slides up smoothly without clipping */
  opacity: 1;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

/* Pocket pieces on the front of the envelope */
.pocket-front {
  position: absolute;
  inset: 0;
  background:#1F7A55;
  clip-path: polygon(0 45%, 50% 65%, 100% 45%, 100% 100%, 0 100%);
  border-radius: 0 0 12px 12px;
  z-index: 3;
  pointer-events: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.pocket-left {
  position: absolute;
  inset: 0;
  background: #2D9966;
  clip-path: polygon(0 0, 50% 50%, 0 100%);
  border-radius: 12px 0 0 12px;
  z-index: 3;
  pointer-events: none;
}

.pocket-right {
  position: absolute;
  inset: 0;
  background: #37BC7D;
  clip-path: polygon(100% 0, 50% 50%, 100% 100%);
  border-radius: 0 12px 12px 0;
  z-index: 3;
  pointer-events: none;
}

/* Flap (folds on top of the envelope) */
.flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #012C22;
  clip-path: polygon(0 0, 50% 50%, 100% 0);
  transform-origin: top;
  transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1), z-index 1.4s;
  z-index: 4;
  border-radius: 12px 12px 0 0;
  filter: drop-shadow(0 2px 5px rgba(0,0,0,0.15));
}

.envelope.is-open .flap {
  transform: rotateX(180deg);
  z-index: 1; /* goes behind the card once opened */
}

/* Wax Seal */
.wax-seal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  background: radial-gradient(circle, #ffe894 0%, #d4af37 60%, #997405 100%);
  border-radius: 50%;
  box-shadow: 0 3px 6px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.4);
  z-index: 5;
  transition: opacity 1.0s ease, transform 1.0s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #bf9d2c;
}

.wax-seal::after {
  content: '🎓';
  font-size: 20px;
  filter: drop-shadow(0 1px 1px rgba(0,0,0,0.3));
}

.envelope.is-open .wax-seal {
  opacity: 0;
  transform: translate(-50%, -150%) scale(0.5);
}

.fade-overlay-leave-active {
  transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), filter 1.5s ease;
}
.fade-overlay-leave-to {
  opacity: 0;
  filter: blur(20px);
}
</style>
