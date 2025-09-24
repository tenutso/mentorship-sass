<script setup lang="ts">
import { ref } from "vue";
import { useUserStore } from "~~/stores/user";

const userStore = useUserStore();

const bookings = ref([
  { mentee: "Alice Mentee", start: "2025-10-01 14:00" },
  { mentee: "Bob Mentee", start: "2025-10-03 09:00" },
]);

const availabilities = ref([
  { date: "2025-10-05", time: "10:00" },
  { date: "2025-10-06", time: "14:00" },
]);

const showAddAvailability = ref(false);
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">
      Welcome, {{ userStore.user?.firstName }}
    </h2>

    <!-- Bookings Section -->
    <UCard class="mb-6">
      <template #header>
        <h3 class="text-lg font-semibold">Your Bookings</h3>
      </template>
      <ul class="divide-y">
        <li v-for="b in bookings" :key="b.start" class="py-2">
          <span class="font-medium">{{ b.mentee }}</span> –
          <span class="text-sm text-gray-600">{{ b.start }}</span>
        </li>
      </ul>
    </UCard>

    <!-- Availability Section -->
    <UCard>
      <template #header>
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold">Manage Availability</h3>
          <UButton size="sm" @click="showAddAvailability = true">Add Slot</UButton>
        </div>
      </template>

      <ul class="divide-y">
        <li v-for="a in availabilities" :key="a.date + a.time" class="py-2">
          {{ a.date }} – {{ a.time }}
        </li>
      </ul>
    </UCard>

    <!-- Add Availability Modal -->
    <UModal v-model:open="showAddAvailability">
      <template #content>
      <UCard>
        <template #header>
          <h3 class="text-lg font-semibold">Add Availability</h3>
        </template>

        <UForm @submit="() => { showAddAvailability = false }">
          <UFormGroup label="Date" name="date">
            <UInput type="date" />
          </UFormGroup>
          <UFormGroup label="Time" name="time">
            <UInput type="time" />
          </UFormGroup>

          <div class="flex justify-end gap-2 mt-4">
            <UButton @click="showAddAvailability = false">Cancel</UButton>
            <UButton type="submit" color="primary">Save</UButton>
          </div>
        </UForm>
      </UCard>
      </template>
    </UModal>
  </div>
</template> 
