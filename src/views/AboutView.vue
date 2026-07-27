<template>
  <section>
    <div class="mx-auto max-w-4xl">
      <div class="mb-8 text-center">
        <div
          class="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-700"
        >
          🐾 Tentang Petopia
        </div>
        <h1 class="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Ruang nyaman untuk hewan kesayangan
        </h1>
        <p
          class="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base"
        >
          Petopia membantu kamu menyimpan dan mengelola informasi hewan
          peliharaan dengan mudah.
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <article class="page-card p-6">
          <div
            class="mb-4 grid size-11 place-items-center rounded-2xl bg-pink-100 text-2xl"
          >
            💗
          </div>
          <h2 class="font-extrabold text-ink">Peduli</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500">
            Catat informasi penting agar perawatan hewan lebih teratur.
          </p>
        </article>
        <article class="page-card p-6">
          <div
            class="mb-4 grid size-11 place-items-center rounded-2xl bg-rose-100 text-2xl"
          >
            📋
          </div>
          <h2 class="font-extrabold text-ink">Terorganisir</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500">
            Semua data hewan tersimpan dalam satu direktori yang rapi.
          </p>
        </article>
        <article class="page-card p-6">
          <div
            class="mb-4 grid size-11 place-items-center rounded-2xl bg-fuchsia-100 text-2xl"
          >
            ✨
          </div>
          <h2 class="font-extrabold text-ink">Sederhana</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500">
            Antarmuka ringan dengan alur tambah, edit, dan hapus yang jelas.
          </p>
        </article>
      </div>

      <div
        class="page-card mt-5 bg-gradient-to-br from-pink-600 to-rose-500 p-6 text-white sm:p-8"
      >
        <h2 class="text-xl font-extrabold">Teknologi yang digunakan</h2>
        <p class="mt-2 text-sm leading-6 text-pink-100">
          Vue 3, Vue Router, Tailwind CSS, dan MockAPI.
        </p>
        <RouterLink
          to="/"
          class="mt-6 inline-flex rounded-xl bg-white px-4 py-3 text-sm font-bold text-pink-700 transition hover:bg-pink-50"
        >
          Kembali ke daftar hewan
        </RouterLink>
      </div>
    </div>
  </section>
</template>
