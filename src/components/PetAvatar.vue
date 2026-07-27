<script setup>
import { computed, ref, watch } from "vue";

const props = defineProps({
  name: { type: String, default: "" },
  src: { type: String, default: "" },
  size: { type: String, default: "md" },
});
const failed = ref(false);
const initials = computed(
  () =>
    props.name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "🐾",
);
const sizeClass = computed(() =>
  props.size === "lg"
    ? "size-24 text-3xl rounded-3xl"
    : "size-14 text-lg rounded-2xl",
);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);
</script>

<template>
  <div
    class="grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-pink-200 to-rose-50 font-bold text-pink-700 ring-1 ring-inset ring-pink-200"
    :class="sizeClass"
  >
    <img
      v-if="src && !failed"
      :src="src"
      :alt="`Foto ${name}`"
      class="size-full object-cover"
      loading="lazy"
      @error="failed = true"
    />
    <span v-else aria-hidden="true">{{ initials }}</span>
  </div>
</template>
