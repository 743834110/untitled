<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-semibold text-gray-900">预订信息</h2>
    <form @submit.prevent="handleSubmit" class="mt-6 space-y-6">
      <div>
        <label class="block text-sm font-medium text-gray-700">姓名</label>
        <input
          type="text"
          v-model="formData.name"
          required
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">联系电话</label>
        <input
          type="tel"
          v-model="formData.phone"
          required
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">出发日期</label>
          <input
            type="date"
            v-model="formData.startDate"
            required
            :min="minDate"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">人数</label>
          <input
            type="number"
            v-model="formData.travelers"
            required
            min="1"
            max="10"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">特殊要求</label>
        <textarea
          v-model="formData.specialRequirements"
          rows="3"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        ></textarea>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        确认预订
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Destination } from '../../utils/api'

defineProps<{
  destination: Destination | null
}>()

const emit = defineEmits<{
  (e: 'submit', data: any): void
}>()

const formData = ref({
  name: '',
  phone: '',
  startDate: '',
  travelers: 1,
  specialRequirements: ''
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const handleSubmit = () => {
  emit('submit', { ...formData.value })
}
</script>
