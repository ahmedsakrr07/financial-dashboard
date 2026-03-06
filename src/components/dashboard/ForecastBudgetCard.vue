<template>
  <BaseCard class="h-[80%]">
    <div class="Forecast_header">
      <h3 class="Forecast_title">Forecast & Budget Tuner</h3>

      <p class="Forecast_subtitle">
        Adjust revenue, COS, and OPEX assumptions to see profit scenarios live.
      </p>
    </div>

    <div class="Forecast_sliders">
      <div
        class="slider_item"
        v-for="(slider, index) in sliders"
        :key="index"
      >
        <label>{{ slider.label }}</label>

        <input
          type="range"
          :min="slider.min"
          :max="slider.max"
          v-model="slider.value"
        />
      </div>
    </div>

    <div class="Forecast_output">
      <div class="output_title">
        Output Snapshot:
      </div>

      <div class="output_table">
        <template v-for="(item, index) in outputs" :key="index">
          <div>{{ item.title }}</div>
          <div>{{ item.current }}</div>
          <div>{{ item.forecast }}</div>
          <div>{{ item.change }}</div>
        </template>
      </div>
    </div>

    <div class="Forecast_note">
      <p class="note_title">Ledgers AI</p>

      <p>
        These adjustments show how changes in revenue, costs,
        and spending can influence your profit.
      </p>
    </div>

  </BaseCard>
</template>

<script setup>
import { ref } from "vue"
import BaseCard from "../reusebleCard/BasedCard.vue"

const sliders = ref([
  {
    label: "Revenue Growth",
    min: 0,
    max: 100,
    value: 50
  },
  {
    label: "COS % of Revenue",
    min: 0,
    max: 100,
    value: 40
  },
  {
    label: "OpEx Change",
    min: -50,
    max: 50,
    value: 0
  },
  {
    label: "Seasonality",
    min: 0,
    max: 100,
    value: 30
  },
  {
    label: "Pipeline Confidence",
    min: 0,
    max: 100,
    value: 70
  }
])

const outputs = ref([
  {
    title: "Gross Profit",
    current: "1,250,000",
    forecast: "1,250,000",
    change: "- / -"
  },
  {
    title: "Net Profit",
    current: "650,000",
    forecast: "650,000",
    change: "- / -"
  },
  {
    title: "OpEx",
    current: "600,000",
    forecast: "600,000",
    change: "- / -"
  },
  {
    title: "Gross Margin",
    current: "52%",
    forecast: "52%",
    change: "- / -"
  }
])
</script>