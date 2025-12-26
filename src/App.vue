<template>
  <div id="app" class="app-container">
    <HeaderBar />

    <main>
      <router-view />
    </main>

    <FooterBar />
  </div>
</template>

<script>
import HeaderBar from "./components/HeaderBar.vue";
import FooterBar from "./components/FooterBar.vue";

export default {
  components: { HeaderBar, FooterBar }
};
</script>

<style>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}
</style>
