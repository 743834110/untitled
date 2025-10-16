<template>
  <div class="min-h-screen">
    <Hero />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SearchFilter @search="handleSearch" />
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <DestinationCard
          v-for="destination in filteredDestinations"
          :key="destination.id"
          :destination="destination"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Hero from '../components/home/Hero.vue';
import SearchFilter from '../components/home/SearchFilter.vue';
import DestinationCard from '../components/home/DestinationCard.vue';
import { getDestinations } from '../utils/api';
import type { Destination } from '../utils/api';

const destinations = ref<Destination[]>([]);
const filteredDestinations = ref<Destination[]>([]);
const loading = ref(false);

const fetchDestinations = async () => {
  loading.value = true;
  try {
    const response = await getDestinations();
    destinations.value = response.data;
    filteredDestinations.value = response.data;
  } catch (error) {
    console.error('Error fetching destinations:', error);
  } finally {
    loading.value = false;
  }
};

const handleSearch = (searchParams: { location?: string; priceRange?: number[] }) => {
  filteredDestinations.value = destinations.value.filter(dest => {
    const locationMatch = !searchParams.location ||
      dest.location.toLowerCase().includes(searchParams.location.toLowerCase());
    const priceMatch = !searchParams.priceRange ||
      (dest.price >= searchParams.priceRange[0] && dest.price <= searchParams.priceRange[1]);
    return locationMatch && priceMatch;
  });
};

onMounted(fetchDestinations);
</script>
