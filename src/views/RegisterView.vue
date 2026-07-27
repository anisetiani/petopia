<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
const logo = "/images/logo.png";
const router = useRouter();
const auth = useAuthStore();
const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});
async function submit() {
  auth.errorMessage = "";
  if (form.password !== form.confirmPassword) {
    auth.errorMessage = "Konfirmasi password tidak sama.";
    return;
  }
  try {
    await auth.register({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      avatar: "",
      role: "user",
    });
    await router.push({ name: "login", query: { registered: "1" } });
  } catch (error) {
    console.error(error);
  }
}
</script>

<template>
  <main
    class="flex min-h-screen items-center justify-center bg-pink-50/50 px-4 py-10"
  >
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <img :src="logo" alt="Petopia" class="mx-auto size-28" />
        <h1 class="mt-3 text-3xl font-extrabold text-ink">Buat akun Petopia</h1>
        <p class="mt-2 text-sm text-slate-500">
          Mulai kelola data hewan kesayanganmu.
        </p>
      </div>
      <form class="page-card p-6 sm:p-8" @submit.prevent="submit">
        <div
          v-if="auth.errorMessage"
          class="mb-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
          role="alert"
        >
          {{ auth.errorMessage }}
        </div>
        <label class="text-sm font-bold text-ink"
          >Nama<input
            v-model="form.name"
            required
            class="form-input mt-2"
            placeholder="Nama lengkap" /></label
        ><label class="mt-5 block text-sm font-bold text-ink"
          >Email<input
            v-model="form.email"
            required
            type="email"
            class="form-input mt-2"
            placeholder="nama@email.com" /></label
        ><label class="mt-5 block text-sm font-bold text-ink"
          >Password<input
            v-model="form.password"
            required
            minlength="6"
            type="password"
            class="form-input mt-2"
            placeholder="Minimal 6 karakter" /></label
        ><label class="mt-5 block text-sm font-bold text-ink"
          >Konfirmasi password<input
            v-model="form.confirmPassword"
            required
            type="password"
            class="form-input mt-2"
            placeholder="Ulangi password" /></label
        ><button
          class="btn-primary mt-6 w-full"
          type="submit"
          :disabled="auth.isLoading"
        >
          {{ auth.isLoading ? "Mendaftarkan..." : "Register" }}
        </button>
        <p class="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun?
          <RouterLink
            to="/login"
            class="font-bold text-pink-700 hover:text-pink-800"
            >Login</RouterLink
          >
        </p>
      </form>
    </div>
  </main>
</template>
