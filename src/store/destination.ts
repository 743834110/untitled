import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Destination } from '../types'
import { fetchDestinationsApi } from '../utils/api'

export const useDestinationStore = defineStore('destination', () => {
  const destinations = ref<Destination[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchDestinations() {
    loading.value = true
    error.value = null
    try {
      destinations.value = await fetchDestinationsApi()
    } catch (e) {
      error.value = e instanceof Error ? e.message : '获取目的地失败'
    } finally {
      loading.value = false
    }
  }

  return {
    destinations,
    loading,
    error,
    fetchDestinations
  }
})
