<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import PetAvatar from '@/components/PetAvatar.vue'
import { usePetStore } from '@/stores/petStore'

const route = useRoute(); const petStore = usePetStore(); const searchQuery = ref(''); const actionError = ref('')
const filteredPets = computed(() => { const query = searchQuery.value.trim().toLowerCase(); return query ? petStore.pets.filter((pet) => [pet.name, pet.species, pet.owner].some((value) => value?.toLowerCase().includes(query))) : petStore.pets })
async function fetchPets() { try { await petStore.fetchPets() } catch (error) { console.error(error) } }
async function removePet(pet) { if (!window.confirm(`Hapus ${pet.name || 'hewan ini'}?`)) return; actionError.value = ''; try { await petStore.removePet(pet.id) } catch (error) { actionError.value = 'Hewan gagal dihapus. Silakan coba lagi.'; console.error(error) } }
onMounted(() => { if (!petStore.pets.length) fetchPets() })
</script>

<template>
  <section>
    <div v-if="actionError" class="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700" role="alert">{{ actionError }}</div>
    <div v-if="route.query.created === '1'" class="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800" role="status">Hewan berhasil ditambahkan.</div>
    <div v-if="route.query.updated === '1'" class="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800" role="status">Data hewan berhasil diperbarui.</div>
    <div class="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div><div class="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-700">🐾 Pet directory</div><h1 class="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Daftar Hewan</h1><p class="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">Kelola data hewan kesayangan yang terdaftar di Petopia.</p></div>
      <RouterLink to="/pets/add" class="btn-primary w-full md:w-auto">＋ Tambah hewan</RouterLink>
    </div>
    <div class="page-card overflow-hidden">
      <div class="flex flex-col gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"><input v-model="searchQuery" type="search" class="form-input sm:max-w-sm" placeholder="Cari nama, jenis, atau pemilik..." aria-label="Cari hewan" /><div class="flex items-center justify-between gap-3"><span class="text-sm font-semibold text-slate-500">{{ filteredPets.length }} hewan</span><button type="button" class="btn-secondary !px-3 !py-2.5" :disabled="petStore.isLoading" @click="fetchPets">↻ Muat ulang</button></div></div>
      <div v-if="petStore.isLoading" class="divide-y divide-slate-100" aria-live="polite"><div v-for="index in 5" :key="index" class="flex animate-pulse items-center gap-4 px-4 py-5 sm:px-6"><div class="size-14 rounded-2xl bg-slate-100"></div><div class="flex-1"><div class="h-4 w-36 rounded bg-slate-100"></div><div class="mt-2 h-3 w-52 rounded bg-slate-100"></div></div></div></div>
      <div v-else-if="petStore.errorMessage" class="px-5 py-16 text-center" role="alert"><h2 class="text-lg font-bold text-ink">Belum terhubung ke API</h2><p class="mx-auto mt-2 max-w-md text-sm text-slate-500">{{ petStore.errorMessage }}</p><button type="button" class="btn-secondary mt-5" @click="fetchPets">Coba lagi</button></div>
      <div v-else-if="filteredPets.length === 0" class="px-5 py-16 text-center"><div class="text-4xl">🐶</div><h2 class="mt-4 text-lg font-bold text-ink">Hewan tidak ditemukan</h2><p class="mt-2 text-sm text-slate-500">Coba kata pencarian lain atau tambahkan data baru.</p></div>
      <ul v-else class="divide-y divide-slate-100"><li v-for="(pet, index) in filteredPets" :key="pet.id" class="group flex items-center gap-4 px-4 py-4 transition hover:bg-pink-50/50 sm:px-6 sm:py-5"><PetAvatar :name="pet.name" :src="pet.photo" /><div class="min-w-0 flex-1"><h2 class="truncate text-sm font-bold text-ink sm:text-base">{{ pet.name || 'Tanpa nama' }}</h2><p class="mt-1 truncate text-xs text-slate-500 sm:text-sm">{{ pet.species || 'Jenis belum diisi' }} · {{ pet.owner || 'Pemilik belum diisi' }}</p></div><span class="hidden rounded-full bg-pink-50 px-2.5 py-1 text-xs font-bold text-pink-700 sm:inline">{{ pet.status || 'Aktif' }}</span><div class="flex items-center gap-1"><RouterLink :to="{ name: 'edit-pet', params: { id: pet.id } }" class="focus-ring rounded-lg p-2 text-slate-400 hover:bg-pink-100 hover:text-pink-700" :aria-label="`Edit ${pet.name}`">✎</RouterLink><button type="button" class="focus-ring rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50" :disabled="petStore.deletingId === pet.id" :aria-label="`Hapus ${pet.name}`" @click="removePet(pet)">{{ petStore.deletingId === pet.id ? '…' : '⌫' }}</button></div><span class="hidden w-8 text-right text-xs font-semibold text-slate-300 sm:inline">#{{ String(pet.id ?? index + 1).padStart(2, '0') }}</span></li></ul>
    </div>
  </section>
</template>
