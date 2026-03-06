<template>
  <header class="TobBar_header">
    <div class="container">
      <!-- Essentials -->
      <div class="Essentials " >
        <h1 class="Essentials_Title "><span>the</span> Essentials.</h1>
        <p class="Essentials_Subtitle">
          Here's how your business is performing today.
        </p>
      </div>

      <div class="Tabs_container">
        <!-- tabs Icon -->
        <div class="Tabs_icon">
          <i class="pi pi-th-large text-[#2E98E9] text-lg"></i>
        </div>

        <!-- Tabs -->
        <div class="Tabs_content">
          <button
            v-for="tab in tabs"
            :key="tab"
            @click="activeTab = tab"
            :class="[
              'px-3 web:px-7 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-200',
              activeTab === tab
                ? 'bg-[#2E98E9] text-white py-1 '
                : 'text-gray-600 hover:bg-gray-100',
            ]"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <!-- Date -->
      <div class="Date_container">
        <div class="Date_content">Sep 25</div>

        <!-- Menu -->
        <div class="Date_menu">
          <i class="pi pi-bars text-lg"></i>
        </div>

<div class="Icons_container">
  <div class="icon_box">
    <i class="pi pi-bell"></i>
  </div>

  <div class="icon_box">
    <i class="pi pi-sliders-h"></i>
  </div>

  <div class="icon_box">
    <i class="pi pi-database"></i>
  </div>

  <div class="icon_box">
    <i class="pi pi-chart-bar"></i>
  </div>
</div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";

const tabs = ["FINANCE", "SALES", "HR", "MGMT"];
const activeTab = ref("FINANCE");
</script>
