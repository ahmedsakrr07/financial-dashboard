<template>
  <BaseCard>

    <div class="Revenue_vs_Expenses ">
      <h3 class=" Revenue_vs_Expenses_Title ">
        Revenue vs Expenses
      </h3>

    <i class="pi pi-angle-down text-lg"></i>

    </div>

    <Chart
      type="bar"
      :data="chartData"
      :options="chartOptions"
      class="h-[252px]"
    />

  </BaseCard>
</template>

<script setup>

import { ref } from 'vue'
import Chart from 'primevue/chart'
import BaseCard from '../reusebleCard/BasedCard.vue'

const chartData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue',
      backgroundColor: '#2E98E9',
      data: [1200, 1500, 1800, 1400, 2000, 1700, 1900, 1600, 1800, 2000, 2200, 2500]
    },
    {
      label: 'Expenses',
      backgroundColor: 'oklch(65.6% 0.241 354.308)',
      data: [900, 1100, 1300, 1000, 1600, 1400, 1600, 1300, 1500, 1700, 1900, 2100]
    }
  ]
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom'
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      }
    },
    y: {
      grid: {
        color: '#f1f5f9'
      }
    }
  }
})

</script>