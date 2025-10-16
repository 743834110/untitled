<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-semibold text-gray-900">价格详情</h2>
    <div class="mt-4 space-y-4">
      <div class="flex justify-between items-center">
        <span class="text-gray-600">基础价格</span>
        <span class="text-gray-900">¥{{ basePrice }}</span>
      </div>
      <div class="flex justify-between items-center">
        <div class="flex items-center">
          <span class="text-gray-600">保险服务</span>
          <input
            type="checkbox"
            v-model="addInsurance"
            class="ml-2 rounded text-blue-600 focus:ring-blue-500"
          />
        </div>
        <span class="text-gray-900">¥{{ insurancePrice }}</span>
      </div>
      <div class="flex justify-between items-center">
        <div class="flex items-center">
          <span class="text-gray-600">接送服务</span>
          <input
            type="checkbox"
            v-model="addTransfer"
            class="ml-2 rounded text-blue-600 focus:ring-blue-500"
          />
        </div>
        <span class="text-gray-900">¥{{ transferPrice }}</span>
      </div>
      <div class="pt-4 border-t border-gray-200">
        <div class="flex justify-between items-center font-semibold">
          <span>总价</span>
          <span class="text-xl text-blue-600">¥{{ totalPrice }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  basePrice: number
}>()

const addInsurance = ref(false)
const addTransfer = ref(false)

const insurancePrice = computed(() => addInsurance.value ? 199 : 0)
const transferPrice = computed(() => addTransfer.value ? 299 : 0)

const totalPrice = computed(() => {
  return props.basePrice + insurancePrice.value + transferPrice.value
})
</script>
