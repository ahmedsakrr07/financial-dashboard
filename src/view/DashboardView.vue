<template>
  <DashboardLayout>
    <template #content>
      <ChartsSection />
    </template>
  </DashboardLayout>
</template>

<script setup>
import DashboardLayout from '../components/Layout/DashboardLayout.vue'
import ChartsSection from '../components/dashboard/ChartsSection.vue'
</script>