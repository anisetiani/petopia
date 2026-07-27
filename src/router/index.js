import { createRouter, createWebHistory } from "vue-router";

import AddPetView from "@/views/AddPetView.vue";
import AboutView from "@/views/AboutView.vue";
import DashboardView from "@/views/DashboardView.vue";
import EditPetView from "@/views/EditPetView.vue";
import LoginView from "@/views/LoginView.vue";
import PetListView from "@/views/PetListView.vue";
import RegisterView from "@/views/RegisterView.vue";
import { useAuthStore } from "@/stores/authStore";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView,
      meta: { title: "Login", public: true },
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView,
      meta: { title: "Register", public: true },
    },
    {
      path: "/",
      name: "pets",
      component: PetListView,
      meta: { title: "Daftar Hewan" },
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: DashboardView,
      meta: { title: "Dashboard" },
    },
    {
      path: "/pets/add",
      name: "add-pet",
      component: AddPetView,
      meta: { title: "Tambah Hewan" },
    },
    {
      path: "/about",
      name: "about",
      component: AboutView,
      meta: { title: "Tentang Petopia" },
    },
    {
      path: "/pets/:id/edit",
      name: "edit-pet",
      component: EditPetView,
      meta: { title: "Edit Hewan" },
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (!to.meta.public && !auth.isAuthenticated)
    return { name: "login", query: { redirect: to.fullPath } };
  if (to.meta.public && auth.isAuthenticated) return { name: "pets" };
});

router.afterEach((to) => {
  document.title = `${to.meta.title ?? "Petopia"} · Petopia`;
});

export default router;
