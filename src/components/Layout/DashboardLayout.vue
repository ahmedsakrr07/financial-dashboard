<template>
  <div class="dashboard ">

    <SideBar />

    <div class=" main_content ">

      <TobBar />

      <main class="flex-1 mobile:p-2 web:p-6 ">
        <div class="container">
          <slot name="content" />
        </div>
      </main>

    </div>

  </div>
</template>

<script setup>
import SideBar from './SideBar.vue';
import TobBar from './TobBar.vue';
</script>