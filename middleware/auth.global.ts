import { useUserStore } from "../stores/user";

export default defineNuxtRouteMiddleware((to) => {
  const userStore = useUserStore();

  if (to.path.startsWith("/dashboard")) {
    if (!userStore.user) return navigateTo("/");
    if (to.path.includes("mentor") && userStore.user.role !== "MENTOR") {
      return navigateTo("/dashboard/mentee");
    }
    if (to.path.includes("mentee") && userStore.user.role !== "MENTEE") {
      return navigateTo("/dashboard/mentor");
    }
  }
});
