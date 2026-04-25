<template>
  <HeaderMenu />
  <div class="main-scroll-container h-[calc(100vh-80px)] md:h-screen mt-20 md:mt-0 overflow-y-auto scroll-smooth snap-y snap-mandatory md:snap-none scroll-pt-0 md:scroll-pt-20">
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
      <div v-if="showSplash" class="fixed inset-0 z-[9999] flex items-center justify-center bg-[#162456]">
        <!-- Background texture -->
        <div class="absolute inset-0 bg-[url('/fotos/fondo/fondo1.png')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div class="absolute inset-0 backdrop-blur-2xl"></div>
        
        <div class="relative z-[10000] text-center p-12 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] shadow-2xl max-w-[90%] md:max-w-[450px] splash-fade-in">
          <!-- Two Interlocking Rings Icon in White -->
          <div class="mb-8 flex justify-center">
            <svg class="w-16 h-16 text-white opacity-90 drop-shadow-sm" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2">
              <circle cx="24" cy="32" r="15" />
              <circle cx="40" cy="32" r="15" />
            </svg>
          </div>
          
          <h2 class="font-['Cinzel',serif] text-[#DBEAFE] text-sm tracking-[6px] uppercase mb-4 opacity-60">Estás Invitado a</h2>
          <h1 class="font-['Pinyon_Script',cursive] text-6xl text-white mb-8 drop-shadow-lg">Nuestra Boda</h1>
          
          <div class="h-[1px] w-20 bg-[#FEF9C2]/20 mx-auto mb-10"></div>
          
          <button @click="enterInvitation" class="group relative px-12 py-5 bg-[#DBEAFE] text-[#162456] rounded-full font-bold uppercase tracking-[4px] text-sm transition-all duration-500 hover:scale-105 active:scale-95 shadow-xl hover:shadow-[0_0_30px_rgba(254,249,194,0.3)] overflow-hidden">
            <span class="relative z-10">Entrar</span>
            <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
          </button>
          
          <p class="text-white/40 text-[10px] uppercase tracking-[2px] mt-10 animate-pulse font-light">Bienvenido</p>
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
    <source src="/Music/Mariachi-RegaloDeDios.mp3" type="audio/mpeg">
  </audio>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import HeaderMenu from './components/HeaderMenu.vue'
import HeroSection from './components/HeroSection.vue'
import CountdownTimer from './components/CountdownTimer.vue'
import OurStory from './components/OurStory.vue'
import ParentsSection from './components/ParentsSection.vue'
import Padrinos from './components/Padrinos.vue'
import EventDetails from './components/EventDetails.vue'
import RecepcionDetails from './components/RecepcionDetails.vue'
import RegaloSection from './components/RegaloSection.vue'
import HotelesRec from './components/HotelesRec.vue'
import RSVPForm from './components/RSVPForm.vue'
import MainFooter from './components/MainFooter.vue'
import ScrollToTop from './components/ScrollToTop.vue'

// Audio Management Logic
const audioRef = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const showSplash = ref(true);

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
.fade-overlay-leave-active {
  transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), filter 1.5s ease;
}
.fade-overlay-leave-to {
  opacity: 0;
  filter: blur(20px);
}

@keyframes splashFadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.splash-fade-in {
  animation: splashFadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
