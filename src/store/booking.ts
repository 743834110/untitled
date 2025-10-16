import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Destination, BookingForm } from '../types'
import { fetchDestinationApi } from '../utils/api'

export const useBookingStore = defineStore('booking', () => {
  const destination = ref<Destination | null>(null)
  const bookingForm = ref<BookingForm>({
    startDate: '',
    endDate: '',
    guests: 1,
    roomType: '',
    extras: []
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchDestination(id: string) {
    loading.value = true
    error.value = null
    try {
      destination.value = await fetchDestinationApi(id)
    } catch (e) {
      error.value = e instanceof Error ? e.message : '获取目的地详情失败'
    } finally {
      loading.value = false
    }
  }

  function updateBookingForm(data: Partial<BookingForm>) {
    bookingForm.value = { ...bookingForm.value, ...data }
  }

  return {
    destination,
    bookingForm,
    loading,
    error,
    fetchDestination,
    updateBookingForm
  }
})
