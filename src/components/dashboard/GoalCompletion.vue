<template>
  <BaseCard>
    <h3 class="GoalCompletion_Title">Goal Completion</h3>

    <div class="Rev">
      <div class="Rev_Goals">
        <span>Rev</span>
        <span>{{ goals.rev }}%</span>
      </div>

      <div class="Rev_Progress">
        <div class="Rev_Bar" :style="{ width: goals.rev + '%' }"></div>
      </div>
    </div>

    <div>
      <div class="Opex">
        <span>OpEx</span>
        <span>{{ goals.opex }}%</span>
      </div>

      <div class="Opex_Progress">
        <div class="Opex_Bar" :style="{ width: goals.opex + '%' }"></div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { reactive } from "vue";
import BaseCard from "../reusebleCard/BasedCard.vue";

const goals = reactive({
  rev: 80,
  opex: 55,
});
</script>
