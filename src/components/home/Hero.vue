<template>
  <div class="relative bg-gray-900 h-[600px]">
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="Hero background"
        class="w-full h-full object-cover opacity-60"
      />
    </div>
    <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
        探索世界的每个角落
      </h1>
      <p class="mt-6 text-xl text-gray-100 max-w-3xl">
        发现令人惊叹的目的地，体验独特的文化，创造终身难忘的回忆。
      </p>
      <div class="mt-10">
        <RouterLink
          to="/booking"
          class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          立即预订
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
