<script setup>
import AppLayout from "@/components/AppLayout.vue";
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <AppLayout v-if="!route.meta.public">
    <RouterView />
  </AppLayout>
  <RouterView v-else />
</template>
