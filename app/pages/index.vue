<script setup lang="ts">
import { useUserStore } from "~~/stores/user";
const userStore = useUserStore();
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
    <UCard class="max-w-md w-full text-center">
      <template #header>
        <img src="https://www.csnm.ca/uploaded/63/web/website/csnm_logo.gif" alt="Organization Logo" class="h-20 mx-auto" />
      </template>

      <h1 class="text-2xl font-bold mb-2">
        {{ userStore.user?.orgName || "Mentorship Program" }}
      </h1>
      <p class="mb-6 text-gray-600">
        Connecting mentors and mentees through meaningful sessions.
      </p>

      <div class="flex justify-center gap-4">
        <UButton
          v-if="!userStore.user"
          color="primary"
          @click="userStore.login('MENTEE')"
        >
          Login as Mentee
        </UButton>
        <UButton
          v-if="!userStore.user"
          color="secondary"
          @click="userStore.login('MENTOR')"
        >
          Login as Mentor
        </UButton>

        <UButton
          v-else
          color="success"
          :to="userStore.user.role === 'MENTOR'
            ? '/dashboard/mentor'
            : '/dashboard/mentee'"
        >
          Go to Dashboard
        </UButton>
      </div>
    </UCard>
  </div>
</template>

