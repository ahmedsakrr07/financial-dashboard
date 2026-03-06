<template>
  <aside class="SideBar">
    <div class="logo">
      <img src="../../assets/ledgers.jpg" alt="logo" />
    </div>

    <nav class="nav">
      <div
        v-for="(item) in menuItems"
        :key="item.id"
        class="Sidbar_icons"
        :class="{ active: activeId === item.id }"
        @click="setActive(item.id)"
      >
        <i :class="item.icon"></i>
      </div>
    </nav>
  </aside>
</template>


<script setup>
import { ref } from "vue"

const activeId  = ref(1)

const menuItems = [
  { id: 1, icon: "pi pi-th-large" },
  { id: 2, icon: "pi pi-chart-line" },
  { id: 3, icon: "pi pi-users" },
  { id: 4, icon: "pi pi-cog" }
]

const setActive = (id) => {
  activeId.value = id
}
</script>
