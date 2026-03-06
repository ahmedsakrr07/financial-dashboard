<template>
  <BaseCard>

    <h3 class="CashBank_Title">
      Cash In Bank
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
      data: [200,180,250,220,270,240,230,210,260,220,225,290],
      borderColor: '#3B82F6',
      backgroundColor: 'transparent',
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#fff',
      pointBorderColor: '#3B82F6',
      borderWidth: 2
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