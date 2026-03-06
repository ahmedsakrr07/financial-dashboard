<template>
  <BaseCard>

    <div class=" Profitloss_Loss ">
      <h3 class=" Profitloss_container_Title">
        <span class="text-blue-600">Profit</span>/<span class="text-pink-500">Loss</span>
      </h3>
    </div>

    <Chart
      type="line"
      :data="chartData"
      :options="chartOptions"
      class="h-[80px]"
    />

  </BaseCard>
</template>

<script setup>
import { ref } from "vue"
import Chart from "primevue/chart"
import BaseCard from "../reusebleCard/BasedCard.vue"

const chartData = ref({
  labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"],
  datasets: [
    {
      label: "Loss",
      data: [-200, -120, -300, -80, -250, -400, -50, 0, null, null],
      fill: true,
      tension: 0.4,
      borderColor: "#ff4d8d",
      backgroundColor: "rgba(255,77,141,0.4)",
      pointRadius: 0
    },
    {
      label: "Profit",
      data: [null, null, null, null, null, -20, 50, 200, 150, 300],
      fill: true,
      tension: 0.4,
      borderColor: "#2E98E9",
      backgroundColor: "rgba(46,152,233,0.4)",
      pointRadius: 0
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