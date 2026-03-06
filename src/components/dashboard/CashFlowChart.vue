<template>
  <BaseCard>

    <div class="CashFlow_container ">
      <h3 class="CashFlow_Title">
        Cash Inflow vs Outflow
      </h3>
    </div>

    <Chart
      type="line"
      :data="chartData"
      :options="chartOptions"
      class="h-[245px]"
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
      label: 'Inflow',
      data: [420,350,480,460,520,600,550,610,640,670,690,720],
      fill: true,
      tension: 0.4,
      borderColor: '#3B82F6',
      backgroundColor: 'rgba(59,130,246,0.3)'
    },
    {
      label: 'Outflow',
      data: [300,260,320,300,310,420,330,360,400,420,450,480],
      fill: true,
      tension: 0.4,
      borderColor: '#F43F5E',
      backgroundColor: 'rgba(244,63,94,0.3)'
    }
  ]
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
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