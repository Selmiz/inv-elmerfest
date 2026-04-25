<template>
  <div class="music-player-container">
    <!-- UI Controls in Header (Control global state) -->
    <div class="music-controls flex items-center gap-2">
      <div class="flex items-center gap-1 bg-white/20 backdrop-blur-sm p-1 rounded-full border border-white/30 ml-2">
        <!-- Play/Pause Button -->
        <button @click="audioState.togglePlay()" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white" :title="audioState.isPlaying.value ? 'Pausar' : 'Reproducir'">
          <svg v-if="audioState.isPlaying.value" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6zm8 0h4v16h-4z"/>
          </svg>
          <svg v-else class="w-4 h-4 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>

        <!-- Mute Button -->
        <button @click="audioState.toggleMute()" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white" :title="audioState.isMuted.value ? 'Activar Sonido' : 'Silenciar'">
          <svg v-if="audioState.isMuted.value" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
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
import { inject } from 'vue';

const audioState = inject('audioState');
</script>

<style scoped>
.music-controls {
  pointer-events: auto;
}
</style>
