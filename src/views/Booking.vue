<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- 左侧图片展示 -->
        <div>
          <ImageGallery :images="destinationImages" />
          <div class="mt-8 bg-white rounded-lg shadow p-6">
            <h2 class="text-2xl font-bold text-gray-900">{{ destination?.name }}</h2>
            <p class="mt-4 text-gray-600">{{ destination?.description }}</p>
            <div class="mt-4">
              <h3 class="font-semibold text-gray-900">特色：</h3>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="feature in destination?.features"
                  :key="feature"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {{ feature }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧预订表单 -->
        <div>
          <BookingForm
            :destination="destination"
            @submit="handleBookingSubmit"
          />
          <PriceCalculator
            v-if="destination"
            :basePrice="destination.price"
            class="mt-6"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageGallery from '../components/booking/ImageGallery.vue'
import BookingForm from '../components/booking/BookingForm.vue'
import PriceCalculator from '../components/booking/PriceCalculator.vue'
import { getDestinationById, createBooking } from '../utils/api'
import type { Destination } from '../utils/api'

const route = useRoute()
const router = useRouter()
const destination = ref<Destination | null>(null)

// 模拟更多目的地图片
const destinationImages = ref<string[]>([])

const fetchDestination = async () => {
  try {
    const id = Number(route.query.id)
    if (!id) {
      router.push('/')
      return
    }
    const response = await getDestinationById(id)
    destination.value = response.data
    // 模拟多张图片
    destinationImages.value = [
      destination.value.imageUrl,
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1'
    ]
  } catch (error) {
    console.error('Error fetching destination:', error)
    router.push('/')
  }
}

const handleBookingSubmit = async (bookingData: any) => {
  try {
    await createBooking({
      ...bookingData,
      destinationId: destination.value?.id
    })
    alert('预订成功！')
    router.push('/')
  } catch (error) {
    console.error('Error creating booking:', error)
    alert('预订失败，请重试')
  }
}

onMounted(fetchDestination)
</script>
