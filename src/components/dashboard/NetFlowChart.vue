<template>
  <BaseCard>

    <h3 class="NetFlow_Title ">
      NetFlow
    </h3>

    <Chart
      type="line"
      :data="chartData"
      :options="chartOptions"
      class="h-[80px]"
    />

  </BaseCard>
</template>

<script setup>
import { ref } from 'vue'
import Chart from 'primevue/chart'
import BaseCard from '../reusebleCard/BasedCard.vue'

const chartData = ref({
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  datasets: [
    {
      data: [50,70,60,80,90,100,95,60,-20,10,15,40],
      borderColor: '#3B82F6',
      tension: 0.4,
      pointRadius: 3,
      pointBackgroundColor: '#3B82F6'
    }
  ]
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }
  },
  scales: {
    x: { display: false },
    y: { display: false }
  }
})
</script>