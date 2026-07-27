<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
const logo = "/images/logo.png";
const router = useRouter();
const auth = useAuthStore();
const form = reactive({ email: "", password: "" });
async function submit() {
  try {
    await auth.login(form.email, form.password);
    await router.push({ name: "dashboard" });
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
        <h1 class="mt-3 text-3xl font-extrabold text-ink">
          Selamat datang di Petopia
        </h1>
        <p class="mt-2 text-sm text-slate-500">
          Masuk untuk mengelola hewan kesayanganmu.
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
          >Email<input
            v-model="form.email"
            type="email"
            required
            class="form-input mt-2"
            placeholder="nama@email.com" /></label
        ><label class="mt-5 block text-sm font-bold text-ink"
          >Password<input
            v-model="form.password"
            type="password"
            required
            class="form-input mt-2"
            placeholder="Masukkan password" /></label
        ><button
          class="btn-primary mt-6 w-full"
          type="submit"
          :disabled="auth.isLoading"
        >
          {{ auth.isLoading ? "Memproses..." : "Login" }}
        </button>
        <p class="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?
          <RouterLink
            to="/register"
            class="font-bold text-pink-700 hover:text-pink-800"
            >Register</RouterLink
          >
        </p>
      </form>
    </div>
  </main>
</template>
