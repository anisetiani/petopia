<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
const logo = "/images/logo.png";
const router = useRouter();
const auth = useAuthStore();
const navItems = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: "dashboard",
  },
  {
    label: "Daftar Hewan",
    to: "/",
    icon: "users",
  },
  {
    label: "About",
    to: "/about",
    icon: "info",
  },
];
</script>

<template>
  <div class="min-h-screen">
    <header
      class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl"
    >
      <div
        class="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8"
      >
        <RouterLink
          to="/"
          class="focus-ring flex items-center gap-3 rounded-xl"
        >
          <img :src="logo" alt="Logo Petopia" class="size-12 object-contain" />
          <span>
            <span
              class="block font-display text-sm font-extrabold leading-tight text-ink sm:text-base"
            >
              Petopia
            </span>
            <span class="hidden text-xs text-slate-400 sm:block"
              >Kelola hewan kesayangan</span
            >
          </span>
        </RouterLink>

        <nav class="flex items-center gap-1.5" aria-label="Navigasi utama">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="focus-ring inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-ink sm:px-4"
            active-class="!bg-pink-50 !text-pink-700"
            :aria-label="item.label"
          >
            <span>{{ item.label }}</span>
          </RouterLink>
          <span class="hidden text-xs font-semibold text-slate-400 lg:inline">{{
            auth.currentUser?.name
          }}</span>
          <button
            type="button"
            class="btn-secondary !px-3 !py-2.5 text-xs"
            @click="
              auth.logout();
              router.push({ name: 'login' });
            "
          >
            Logout
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <slot />
    </main>

    <footer class="px-4 pb-8 text-center text-xs text-slate-400">
      Petopia · Vue 3 & MockAPI
    </footer>
  </div>
</template>
