<template>
  <div class="min-h-screen bg-base-0">
    <router-view />
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

useThemeStore().init()
</script>
