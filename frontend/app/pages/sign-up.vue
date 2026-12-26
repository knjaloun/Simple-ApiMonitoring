<script setup lang="ts">
import SignUpMobileView from '~/views/auth/SignUpMobileView.vue'
import SignUpDesktopView from "~/views/auth/SignUpDesktopView.vue";
const viewport = useViewport();
</script>

<template>
  <SignUpMobileView  v-if="viewport.isLessThan('desktop')"/>
  <SignUpDesktopView v-else/>

</template>


