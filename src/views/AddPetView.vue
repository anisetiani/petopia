<script setup>
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import PetAvatar from "@/components/PetAvatar.vue";
import { usePetStore } from "@/stores/petStore";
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
const isSubmitting = ref(false);
const submitError = ref("");
const previewName = computed(() => form.name.trim() || "Nama hewan");
function validate() {
  errors.name = form.name.trim() ? "" : "Nama hewan wajib diisi.";
  errors.species = form.species.trim() ? "" : "Jenis hewan wajib diisi.";
  return !errors.name && !errors.species;
}
async function handleSubmit() {
  submitError.value = "";
  if (!validate()) return;
  isSubmitting.value = true;
  try {
    await petStore.addPet({
      ...form,
      name: form.name.trim(),
      species: form.species.trim(),
      breed: form.breed.trim(),
      owner: form.owner.trim(),
      photo: form.photo.trim(),
    });
    await router.push({ name: "pets", query: { created: "1" } });
  } catch (error) {
    submitError.value =
      "Hewan gagal disimpan. Periksa VITE_API_URL dan koneksi internet.";
    console.error(error);
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <section>
    <RouterLink
      to="/"
      class="focus-ring mb-6 inline-flex rounded-lg text-sm font-bold text-slate-500"
      >← Kembali ke daftar</RouterLink
    >
    <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div>
        <div class="mb-8">
          <div
            class="mb-3 inline-flex rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-700"
          >
            Data baru
          </div>
          <h1
            class="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Tambah Hewan
          </h1>
          <p class="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Daftarkan hewan kesayangan ke Petopia.
          </p>
        </div>
        <form
          class="page-card p-5 sm:p-8"
          novalidate
          @submit.prevent="handleSubmit"
        >
          <div
            v-if="submitError"
            class="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
            role="alert"
          >
            {{ submitError }}
          </div>
          <div class="grid gap-6 sm:grid-cols-2">
            <label class="text-sm font-bold text-ink"
              >Nama hewan *<input
                v-model="form.name"
                class="form-input mt-2"
                placeholder="Contoh: Mochi"
                @input="errors.name = ''"
              /><small
                v-if="errors.name"
                class="mt-2 block font-medium text-red-600"
                >{{ errors.name }}</small
              ></label
            ><label class="text-sm font-bold text-ink"
              >Jenis hewan *<input
                v-model="form.species"
                class="form-input mt-2"
                placeholder="Kucing, anjing..."
                @input="errors.species = ''"
              /><small
                v-if="errors.species"
                class="mt-2 block font-medium text-red-600"
                >{{ errors.species }}</small
              ></label
            ><label class="text-sm font-bold text-ink"
              >Ras<input
                v-model="form.breed"
                class="form-input mt-2"
                placeholder="Persia, Golden Retriever..." /></label
            ><label class="text-sm font-bold text-ink"
              >Jenis kelamin<select
                v-model="form.gender"
                class="form-input mt-2"
              >
                <option value="">Pilih</option>
                <option>Jantan</option>
                <option>Betina</option>
              </select></label
            ><label class="text-sm font-bold text-ink"
              >Umur<input
                v-model="form.age"
                class="form-input mt-2"
                placeholder="2 tahun" /></label
            ><label class="text-sm font-bold text-ink"
              >Nama pemilik<input
                v-model="form.owner"
                class="form-input mt-2"
                placeholder="Nama pemilik" /></label
            ><label class="text-sm font-bold text-ink sm:col-span-2"
              >URL foto<input
                v-model="form.photo"
                type="url"
                class="form-input mt-2"
                placeholder="https://..."
            /></label>
          </div>
          <div
            class="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end"
          >
            <RouterLink to="/" class="btn-secondary">Batal</RouterLink
            ><button
              type="submit"
              class="btn-primary min-w-40"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? "Menyimpan..." : "Simpan hewan" }}
            </button>
          </div>
        </form>
      </div>
      <aside class="page-card p-6 text-center lg:sticky lg:top-28">
        <p class="text-xs font-bold uppercase tracking-wider text-slate-400">
          Pratinjau
        </p>
        <PetAvatar
          :name="previewName"
          :src="form.photo"
          size="lg"
          class="mx-auto mt-5"
        />
        <h2 class="mt-4 text-lg font-extrabold text-ink">{{ previewName }}</h2>
        <p class="mt-1 text-sm text-slate-500">
          {{ form.species || "Jenis hewan" }}
        </p>
      </aside>
    </div>
  </section>
</template>
