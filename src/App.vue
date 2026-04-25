<template>
  <HeaderMenu />
  <div class="h-[calc(100vh-80px)] md:h-screen mt-20 md:mt-0 overflow-y-auto scroll-smooth snap-y snap-mandatory md:snap-none scroll-pt-0 md:scroll-pt-20">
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
  </div>

  <!-- Global Audio Element -->
  <audio 
    ref="audioRef" 
    loop 
    preload="auto" 
    autoplay 
    playsinline 
    webkit-playsinline
  >
    <source src="/Music/Mariachi-RegaloDeDios.mp3" type="audio/mpeg">
  </audio>
</template>

<script setup>
import { ref, onMounted, onUnmounted, provide } from 'vue'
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

// Global Audio State
const audioRef = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false); // Start unmuted as requested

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

const handleRootInteraction = () => {
  if (audioRef.value && !isPlaying.value) {
    audioRef.value.muted = false;
    isMuted.value = false;
    audioRef.value.play()
      .then(() => {
        isPlaying.value = true;
        console.log("Audio unlocked and playing at root level");
      })
      .catch(e => console.log("Root unlock play() fail:", e));
    
    // Cleanup listeners
    ['click', 'touchstart', 'mousedown', 'scroll'].forEach(evt => {
      window.removeEventListener(evt, handleRootInteraction, true);
    });
  }
};

onMounted(() => {
  if (audioRef.value) {
    // Attempt muted autoplay
    audioRef.value.play().then(() => {
      isPlaying.value = true;
    }).catch(() => {});

    // High-priority capture listener
    ['click', 'touchstart', 'mousedown', 'scroll'].forEach(evt => {
      window.addEventListener(evt, handleRootInteraction, { 
        once: true, 
        capture: true, 
        passive: true 
      });
    });
  }
});

onUnmounted(() => {
  ['click', 'touchstart', 'mousedown', 'scroll'].forEach(evt => {
    window.removeEventListener(evt, handleRootInteraction, true);
  });
});
</script>
