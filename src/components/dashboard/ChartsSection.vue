<template>
  <div class="Charts_container">
    <div class="Chart_left">
      <KpiSection />

      <div class="Revenue_container">
        <div class="Revenue_chart">
          <RevenueChart />
        </div>

        <div class="Profit_container">
          <ProfitLossChart />
          <GoalCompletion />
        </div>
      </div>

      <div class="Cash_container">
        <div class="Cash_chart">
          <CashFlowChart />
        </div>

        <div class="Cash_side">
          <CashInBankChart />

          <NetFlowChart />
        </div>
      </div>
    </div>

    <div class="Chart_right">
      <ForecastBudgetCard />
      <button class="Generate_btn">
          Generate ✨
        </button>
      <CashFlowScenarioCard />
    </div>
  </div>
</template>

<script setup>
import KpiSection from "./KpiSection.vue";
import RevenueChart from "./RevenueChart.vue";
import ProfitLossChart from "./ProfitLossChart.vue";
import GoalCompletion from "./GoalCompletion.vue";
import CashFlowChart from "./CashFlowChart.vue";
import CashInBankChart from "./CashInBankChart.vue";
import NetFlowChart from "./NetFlowChart.vue";
import ForecastBudgetCard from "./ForecastBudgetCard.vue";
import CashFlowScenarioCard from "./CashFlowScenarioCard.vue";
</script>
