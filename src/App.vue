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
</template>

<script setup>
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
</script>
