<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700">目的地</label>
        <input
          type="text"
          v-model="location"
          placeholder="输入城市或景点"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">价格范围</label>
        <div class="flex items-center space-x-4 mt-1">
          <input
            type="number"
            v-model="minPrice"
            placeholder="最低价"
            class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          <span class="text-gray-500">-</span>
          <input
            type="number"
            v-model="maxPrice"
            placeholder="最高价"
            class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
    <div class="mt-6 flex justify-end">
      <button
        @click="handleSearch"
        class="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
      >
        搜索
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const location = ref('')
const minPrice = ref<number | null>(null)
const maxPrice = ref<number | null>(null)

const emit = defineEmits<{
  (e: 'search', params: { location?: string; priceRange?: number[] }): void
}>()

const handleSearch = () => {
  const searchParams: { location?: string; priceRange?: number[] } = {}

  if (location.value) {
    searchParams.location = location.value
  }

  if (minPrice.value !== null && maxPrice.value !== null) {
    searchParams.priceRange = [minPrice.value, maxPrice.value]
  }

  emit('search', searchParams)
}

// 当输入改变时自动搜索
watch([location, minPrice, maxPrice], () => {
  handleSearch()
})
</script>
