<template>
  <div class="music-player-container">
    <!-- Ninja Interaction Unlocker (Invisible Overlay) -->
    <div 
      v-if="!interactionUnlocks" 
      @touchstart="handleNinjaInteraction" 
      @click="handleNinjaInteraction"
      @mousedown="handleNinjaInteraction"
      class="fixed inset-0 z-[9999] bg-transparent cursor-pointer"
      id="music-unlocker"
    ></div>

    <!-- Hidden Audio Element -->
    <audio ref="audioRef" loop preload="auto" playsinline webkit-playsinline>
      <source src="/Music/Mariachi-RegaloDeDios.mp3" type="audio/mpeg">
      Tu navegador no soporta el elemento de audio.
    </audio>

    <!-- UI Controls in Header -->
    <div class="music-controls flex items-center gap-2">
      <div class="flex items-center gap-1 bg-white/20 backdrop-blur-sm p-1 rounded-full border border-white/30 ml-2">
        <!-- Play/Pause Button -->
        <button @click="togglePlay" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white" :title="isPlaying ? 'Pausar' : 'Reproducir'">
          <svg v-if="isPlaying" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6zm8 0h4v16h-4z"/>
          </svg>
          <svg v-else class="w-4 h-4 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>

        <!-- Mute Button -->
        <button @click="toggleMute" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white" :title="isMuted ? 'Activar Sonido' : 'Silenciar'">
          <svg v-if="isMuted" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
          </svg>
          <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const audioRef = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const interactionUnlocks = ref(false);

const handleNinjaInteraction = () => {
  if (interactionUnlocks.value) return;
  
  if (audioRef.value) {
    audioRef.value.muted = false;
    audioRef.value.play()
      .then(() => {
        isPlaying.value = true;
        interactionUnlocks.value = true;
      })
      .catch(e => {
        console.log("Interaction captured but play() failed:", e);
        // We'll keep the overlay if it failed to try again on next touch
      });
  }
};

const togglePlay = () => {
  if (!audioRef.value) return;
  if (isPlaying.value) {
    audioRef.value.pause();
  } else {
    audioRef.value.play();
  }
  isPlaying.value = !isPlaying.value;
};

const toggleMute = () => {
  if (!audioRef.value) return;
  isMuted.value = !isMuted.value;
  audioRef.value.muted = isMuted.value;
};

onMounted(() => {
  // Silent attempt
  if (audioRef.value) {
    audioRef.value.muted = false;
    audioRef.value.play()
      .then(() => {
        isPlaying.value = true;
        interactionUnlocks.value = true;
      })
      .catch(() => {
        console.log("Autoplay blocked. Ninja overlay active.");
      });
  }
});
</script>

<style scoped>
.music-controls {
  pointer-events: auto;
}
</style>
