<template>
  <aside :class="['sidebar', { collapsed: isCollapsed }]">

    <div class="sidebar-header">
      <h2 v-if="!isCollapsed">ADMIN</h2>
      <h2 v-else>A</h2>
    </div>

    <nav class="menu">
      <router-link to="/admin" class="menu-item">
        <i class="ri-dashboard-line"></i>
        <span v-if="!isCollapsed">Dashboard</span>
      </router-link>

      <router-link to="/admin/projets" class="menu-item">
        <i class="ri-folder-2-line"></i>
        <span v-if="!isCollapsed">Projets</span>
      </router-link>

      <router-link to="/admin/ressources" class="menu-item">
        <i class="ri-map-pin-line"></i>
        <span v-if="!isCollapsed">Ressources</span>
      </router-link>

      <router-link to="/admin/users" class="menu-item">
        <i class="ri-user-settings-line"></i>
        <span v-if="!isCollapsed">Utilisateurs</span>
      </router-link>
    </nav>

    <button class="collapse-btn" @click="$emit('toggle')">
      <i class="ri-arrow-left-s-line" v-if="!isCollapsed"></i>
      <i class="ri-arrow-right-s-line" v-else></i>
    </button>

  </aside>
</template>

<script setup>
defineProps({
  isCollapsed: Boolean
});
</script>

<style scoped>
.sidebar {
  width: 240px;
  background: white;
  border-right: 1px solid #ddd;
  transition: width 0.3s;
  padding-top: 20px;
}
.sidebar.collapsed {
  width: 70px;
}

.sidebar-header {
  text-align: center;
  padding-bottom: 20px;
  font-weight: bold;
}

.menu {
  display: flex;
  flex-direction: column;
}

.menu-item {
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
  color: #333;
}

.menu-item:hover {
  background: #e8f5e9;
  color: #0a4f26;
}

.collapse-btn {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 20px;
}
</style>
