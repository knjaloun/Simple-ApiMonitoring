<script setup lang="ts">
import LoginMobileView from "~/views/auth/LoginMobileView.vue";
import LoginDesktopView from "~/views/auth/LoginDesktopView.vue";

const viewport = useViewport();
</script>

<template>
  <LoginMobileView v-if="viewport.isLessThan('desktop')"/>
  <LoginDesktopView v-else/>
</template>

<style scoped>

</style>