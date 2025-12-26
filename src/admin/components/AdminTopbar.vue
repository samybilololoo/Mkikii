<template>
  <header class="topbar">

    <button class="menu-btn" @click="$emit('toggleSidebar')">
      <i class="ri-menu-line"></i>
    </button>

    <div class="topbar-right">
      <span class="user-name">Admin</span>
      <button class="logout-btn" @click="logout">Déconnexion</button>
    </div>

  </header>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  router.push("/login");
};
</script>

<style scoped>
.topbar {
  height: 60px;
  background: white;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.menu-btn {
  border: none;
  background: transparent;
  font-size: 22px;
  cursor: pointer;
}

.logout-btn {
  background: #c62828;
  border: none;
  padding: 8px 15px;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.logout-btn:hover {
  background: #b71c1c;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 15px;
}
</style>
