// stores/user.ts
import { defineStore } from "pinia";
import { ref } from "vue";

type UserRole = "MENTOR" | "MENTEE" | "ADMIN" | null;

export const useUserStore = defineStore("user", () => {
  const user = ref<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    orgName?: string;
  } | null>(null);

  function login(mockRole: UserRole = "MENTEE") {
    // Normally, replace with API call & token storage
    user.value = {
      id: "1",
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      role: mockRole,
      orgName: "CAPS Mentorship Program",
    };
  }

  function logout() {
    user.value = null;
  }

  return { user, login, logout };
});
