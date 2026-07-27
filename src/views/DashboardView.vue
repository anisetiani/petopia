<script setup>
import { computed, onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import PetAvatar from "@/components/PetAvatar.vue";
import { usePetStore } from "@/stores/petStore";

const auth = useAuthStore();
const petStore = usePetStore();

const activeCount = computed(
  () =>
    petStore.pets.filter(
      (pet) => (pet.status || "Aktif").toLowerCase() === "aktif",
    ).length,
);
const speciesCount = computed(
  () =>
    new Set(
      petStore.pets
        .map((pet) => pet.species?.trim().toLowerCase())
        .filter(Boolean),
    ).size,
);
const ownerCount = computed(
  () =>
    new Set(
      petStore.pets
        .map((pet) => pet.owner?.trim().toLowerCase())
        .filter(Boolean),
    ).size,
);
const recentPets = computed(() => petStore.pets.slice(0, 5));

onMounted(() => {
  if (!petStore.pets.length) petStore.fetchPets().catch(() => {});
});
</script>

<template>
  <section>
    <div
      class="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"
    >
      <div>
        <div
          class="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-700"
        >
          Ringkasan Petopia
        </div>
        <h1 class="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Halo, {{ auth.currentUser?.name || "Pet Lover" }} 👋
        </h1>
        <p class="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
          Pantau data hewan kesayanganmu dari satu tempat.
        </p>
      </div>
      <RouterLink to="/pets/add" class="btn-primary w-full md:w-auto"
        >＋ Tambah hewan</RouterLink
      >
    </div>

    <div
      v-if="petStore.errorMessage"
      class="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
      role="alert"
    >
      {{ petStore.errorMessage }}
    </div>
    <div
      v-if="petStore.isLoading"
      class="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      <div
        v-for="index in 4"
        :key="index"
        class="page-card h-32 animate-pulse bg-slate-100"
      ></div>
    </div>
    <div v-else class="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div
        class="page-card bg-gradient-to-br from-pink-600 to-rose-500 p-6 text-white"
      >
        <p class="text-sm font-semibold text-pink-100">Total hewan</p>
        <p class="mt-3 text-4xl font-extrabold">{{ petStore.petCount }}</p>
        <p class="mt-2 text-xs text-pink-100">Data terdaftar</p>
      </div>
      <div class="page-card p-6">
        <p class="text-sm font-semibold text-slate-500">Hewan aktif</p>
        <p class="mt-3 text-4xl font-extrabold text-ink">{{ activeCount }}</p>
        <p class="mt-2 text-xs text-emerald-600">Status aktif</p>
      </div>
      <div class="page-card p-6">
        <p class="text-sm font-semibold text-slate-500">Jenis hewan</p>
        <p class="mt-3 text-4xl font-extrabold text-ink">{{ speciesCount }}</p>
        <p class="mt-2 text-xs text-pink-600">Kategori berbeda</p>
      </div>
      <div class="page-card p-6">
        <p class="text-sm font-semibold text-slate-500">Pemilik</p>
        <p class="mt-3 text-4xl font-extrabold text-ink">{{ ownerCount }}</p>
        <p class="mt-2 text-xs text-slate-400">Dari data hewan</p>
      </div>
    </div>

    <div class="page-card overflow-hidden">
      <div
        class="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6"
      >
        <div>
          <h2 class="text-lg font-extrabold text-ink">Hewan terbaru</h2>
          <p class="mt-1 text-sm text-slate-500">
            Lima data terakhir di direktori Petopia.
          </p>
        </div>
        <RouterLink
          to="/"
          class="text-sm font-bold text-pink-700 hover:text-pink-800"
          >Lihat semua →</RouterLink
        >
      </div>
      <div
        v-if="!petStore.isLoading && !recentPets.length"
        class="px-5 py-14 text-center"
      >
        <div class="text-4xl">🐶</div>
        <p class="mt-3 text-sm text-slate-500">Belum ada data hewan.</p>
      </div>
      <ul v-else class="divide-y divide-slate-100">
        <li
          v-for="pet in recentPets"
          :key="pet.id"
          class="flex items-center gap-4 px-5 py-4 sm:px-6"
        >
          <PetAvatar :name="pet.name" :src="pet.photo" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-bold text-ink">
              {{ pet.name || "Tanpa nama" }}
            </p>
            <p class="mt-1 truncate text-xs text-slate-500">
              {{ pet.species || "Jenis belum diisi" }} ·
              {{ pet.owner || "Pemilik belum diisi" }}
            </p>
          </div>
          <span
            class="rounded-full bg-pink-50 px-2.5 py-1 text-xs font-bold text-pink-700"
            >{{ pet.status || "Aktif" }}</span
          >
        </li>
      </ul>
    </div>
  </section>
</template>
