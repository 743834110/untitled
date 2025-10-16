<template>
  <RouterLink
    :to="`/booking?id=${destination.id}`"
    class="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
  >
    <div class="aspect-w-16 aspect-h-9">
      <img :src="destination.imageUrl" :alt="destination.name" class="object-cover w-full h-full" />
    </div>
    <div class="p-6">
      <div class="flex justify-between items-start">
        <h3 class="text-xl font-semibold text-gray-900">{{ destination.name }}</h3>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          ¥{{ destination.price }}起
        </span>
      </div>
      <p class="mt-2 text-gray-600">{{ destination.description }}</p>
      <div class="mt-4">
        <div class="flex items-center">
          <div class="flex items-center">
            <StarIcon v-for="i in Math.floor(destination.rating)" :key="i" class="h-5 w-5 text-yellow-400" />
          </div>
          <span class="ml-2 text-sm text-gray-600">{{ destination.rating }} 分</span>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="feature in destination.features"
          :key="feature"
          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
        >
          {{ feature }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Destination } from '../../utils/api'
import StarIcon from '../icons/StarIcon.vue'

defineProps<{
  destination: Destination
}>()
</script>
