<template>
  <transition name="fade">
    <button 
      v-if="isVisible" 
      @click="scrollToTop"
      class="fixed bottom-6 right-6 z-[5000] w-12 h-12 flex items-center justify-center bg-[#162456] text-[#FEF9C2] rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border border-white/20 sm:hidden"
      aria-label="Volver arriba"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isVisible = ref(false);
let scrollContainer = null;

const handleScroll = (e) => {
  const scrollTop = e.target.scrollTop;
  isVisible.value = scrollTop > 400;
};

const scrollToTop = () => {
  if (scrollContainer) {
    scrollContainer.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
};

onMounted(() => {
  // We need to find the scrollable container from App.vue
  // In the current structure, it's the main div inside App.vue
  scrollContainer = document.querySelector('.main-scroll-container');
  if (scrollContainer) {
    scrollContainer.addEventListener('scroll', handleScroll);
  }
});

onUnmounted(() => {
  if (scrollContainer) {
    scrollContainer.removeEventListener('scroll', handleScroll);
  }
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.5);
}
</style>
