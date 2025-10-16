<template>
  <div class="space-y-4">
    <!-- 主图片 -->
    <div class="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
      <img
        :src="images[currentIndex]"
        class="w-full h-full object-cover"
        alt="主图片展示"
      />
    </div>
    <!-- 缩略图列表 -->
    <div class="grid grid-cols-3 gap-4">
      <button
        v-for="(image, index) in images"
        :key="index"
        @click="currentIndex = index"
        class="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden focus:outline-none"
        :class="{ 'ring-2 ring-blue-500': currentIndex === index }"
      >
        <img
          :src="image"
          class="w-full h-full object-cover"
          :alt="'缩略图 ' + (index + 1)"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  images: string[]
}>()

const currentIndex = ref(0)
</script>
