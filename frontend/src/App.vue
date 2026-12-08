<script setup>
import AppNavbar from './components/AppNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import GallerySection from './components/GallerySection.vue'
import PriceList from './components/PriceList.vue'
import LocationSection from './components/LocationSection.vue'
import AppFooter from './components/AppFooter.vue'
import MobileBar from './components/MobileBar.vue'
</script>

<template>
  <AppNavbar />
  <main>
    <HeroSection />
    <GallerySection />
    <PriceList />
    <LocationSection />
  </main>
  <AppFooter />
  <MobileBar />
</template>
