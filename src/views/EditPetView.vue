<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { usePetStore } from "@/stores/petStore";
const route = useRoute();
const router = useRouter();
const petStore = usePetStore();
const form = reactive({
  name: "",
  species: "",
  breed: "",
  gender: "",
  age: "",
  owner: "",
  photo: "",
  status: "Aktif",
});
const errors = reactive({ name: "", species: "" });
const isLoading = ref(true);
const isSubmitting = ref(false);
const loadError = ref("");
const submitError = ref("");
function validate() {
  errors.name = form.name.trim() ? "" : "Nama hewan wajib diisi.";
  errors.species = form.species.trim() ? "" : "Jenis hewan wajib diisi.";
  return !errors.name && !errors.species;
}
async function loadPet() {
  try {
    Object.assign(form, await petStore.fetchPet(route.params.id));
  } catch (error) {
    loadError.value = "Data hewan tidak dapat dimuat.";
    console.error(error);
  } finally {
    isLoading.value = false;
  }
}
async function handleSubmit() {
  submitError.value = "";
  if (!validate()) return;
  isSubmitting.value = true;
  try {
    await petStore.editPet(route.params.id, { ...form });
    await router.push({ name: "pets", query: { updated: "1" } });
  } catch (error) {
    submitError.value = "Perubahan gagal disimpan.";
    console.error(error);
  } finally {
    isSubmitting.value = false;
  }
}
onMounted(loadPet);
</script>

<template>
  <section>
    <RouterLink
      to="/"
      class="focus-ring mb-6 inline-flex rounded-lg text-sm font-bold text-slate-500"
      >← Kembali ke daftar</RouterLink
    >
    <div v-if="isLoading" class="page-card mx-auto max-w-2xl animate-pulse p-8">
      <div class="h-8 w-56 rounded bg-slate-100"></div>
      <div class="mt-8 h-48 rounded-xl bg-slate-100"></div>
    </div>
    <div
      v-else-if="loadError"
      class="page-card mx-auto max-w-2xl p-8 text-center"
      role="alert"
    >
      <p class="font-bold text-red-600">{{ loadError }}</p>
      <button
        class="btn-secondary mt-5"
        type="button"
        @click="
          isLoading = true;
          loadError = '';
          loadPet();
        "
      >
        Coba lagi
      </button>
    </div>
    <form
      v-else
      class="page-card mx-auto max-w-3xl p-5 sm:p-8"
      novalidate
      @submit.prevent="handleSubmit"
    >
      <div class="mb-8">
        <div
          class="mb-3 inline-flex rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-700"
        >
          Perbarui data
        </div>
        <h1 class="text-3xl font-extrabold tracking-tight text-ink">
          Edit Hewan
        </h1>
        <p class="mt-2 text-sm text-slate-500">
          Perbarui informasi hewan yang dipilih.
        </p>
      </div>
      <div
        v-if="submitError"
        class="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
      >
        {{ submitError }}
      </div>
      <div class="grid gap-6 sm:grid-cols-2">
        <label class="text-sm font-bold text-ink"
          >Nama hewan *<input
            v-model="form.name"
            class="form-input mt-2"
          /><small v-if="errors.name" class="mt-2 block text-red-600">{{
            errors.name
          }}</small></label
        ><label class="text-sm font-bold text-ink"
          >Jenis hewan *<input
            v-model="form.species"
            class="form-input mt-2"
          /><small v-if="errors.species" class="mt-2 block text-red-600">{{
            errors.species
          }}</small></label
        ><label class="text-sm font-bold text-ink"
          >Ras<input v-model="form.breed" class="form-input mt-2" /></label
        ><label class="text-sm font-bold text-ink"
          >Jenis kelamin<input
            v-model="form.gender"
            class="form-input mt-2" /></label
        ><label class="text-sm font-bold text-ink"
          >Umur<input v-model="form.age" class="form-input mt-2" /></label
        ><label class="text-sm font-bold text-ink"
          >Nama pemilik<input
            v-model="form.owner"
            class="form-input mt-2" /></label
        ><label class="text-sm font-bold text-ink sm:col-span-2"
          >URL foto<input
            v-model="form.photo"
            type="url"
            class="form-input mt-2"
        /></label>
      </div>
      <div class="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-6">
        <RouterLink to="/" class="btn-secondary">Batal</RouterLink
        ><button
          class="btn-primary min-w-40"
          type="submit"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? "Menyimpan..." : "Simpan perubahan" }}
        </button>
      </div>
    </form>
  </section>
</template>
