<template>
  <div :class="['admin-layout', { dark: isDark }]">

    <!-- SIDEBAR -->
    <AdminSidebar :isCollapsed="isCollapsed" @toggle="toggleSidebar" />

    <!-- MAIN AREA -->
    <div class="admin-main">

      <!-- TOPBAR -->
      <AdminTopbar :isCollapsed="isCollapsed" @toggleSidebar="toggleSidebar" />

      <!-- PAGE CONTENT -->
      <div class="admin-content">
        <router-view />
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import AdminSidebar from "../components/AdminSidebar.vue";
import AdminTopbar from "../components/AdminTopbar.vue";

const isCollapsed = ref(false);
const isDark = ref(localStorage.getItem("theme") === "dark");

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value;
};
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f4f6f9;
}

.dark {
  background: #151515;
}

.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.admin-content {
  padding: 30px;
}
</style>
