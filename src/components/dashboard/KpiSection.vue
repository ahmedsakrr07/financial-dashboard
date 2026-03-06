<template>
  <div class="kPI_container">
    <BaseCard v-for="(kpi, index) in kpis" :key="index">
      <div class="Card_content">
        <p class="Card_title">
          {{ kpi.title }}
        </p>

        <div class="Card_value_change">
          <h3 class="Card_value">
            {{ kpi.value }}
          </h3>

          <span
            class="Card_change"
            :class="kpi.change.includes('-') ? 'text-red-400' : 'text-blue-500'"
          >
            {{ kpi.change }}
          </span>
        </div>

        <p class="Card_note">
          {{ kpi.note }}
        </p>
      </div>
    </BaseCard>
  </div>
</template>

<script setup>
import BaseCard from "../reusebleCard/BasedCard.vue";

const kpis = [
  {
    title: "Revenue",
    value: "1,400,000",
    change: "+4%",
    note: "vs previous month",
  },
  {
    title: "Gross Profit",
    value: "1,250,000",
    change: "+4%",
    note: "vs previous month",
  },
  {
    title: "Op. Expenses",
    value: "600,000",
    change: "+34%",
    note: "vs previous month",
  },
  {
    title: "Net Income",
    value: "650,000",
    change: "-25%",
    note: "vs previous month",
  },
  {
    title: "Cash in Bank",
    value: "1,700,000",
    change: "-25%",
    note: "vs previous month",
  },
  {
    title: "Burn Rate",
    value: "750,000",
    change: "-15%",
    note: "vs previous month",
  },
  {
    title: "Runway",
    value: "4.1 / 6.5",
    change: "",
    note: "Gross / Net",
  },
];
</script>
