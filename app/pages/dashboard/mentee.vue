<script setup lang="ts">
import { ref } from "vue";
import { useUserStore } from "~~/stores/user";

const userStore = useUserStore();
const mentors = ref([
  { id: "m1", name: "John Mentor", category: "Leadership" },
  { id: "m2", name: "Sally Mentor", category: "Marketing" },
]);

const showBooking = ref(false);
const selectedMentor = ref<any>(null);

function openBooking(mentor: any) {
  selectedMentor.value = mentor;
  showBooking.value = true;
  console.log(showBooking);
}
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">
      Welcome, {{ userStore.user?.firstName }}
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <UCard v-for="mentor in mentors" :key="mentor.id">
        <template #header>
          <p class="font-semibold">{{ mentor.name }}</p>
        </template>

        <p class="text-gray-600 mb-2">Category: {{ mentor.category }}</p>
        <UButton color="primary" @click="openBooking(mentor)">Book Session</UButton>
      </UCard>
    </div>

    <!-- Booking Modal -->
    <UModal v-model:open="showBooking">
      <template #content>
      <UCard>
        <template #header>
          <h3 class="text-lg font-semibold">Book Session with {{ selectedMentor?.name }}</h3>
        </template>

        <UForm @submit="() => { showBooking = false }">
          <UFormField label="Select Date" name="date">
            <UInput type="date" />
          </UFormField>

          <UFormField label="Select Time" name="time">
            <UInput type="time" />
          </UFormField>

          <div class="flex justify-end gap-2 mt-4">
            <UButton @click="showBooking = false">Cancel</UButton>
            <UButton type="submit" color="primary">Confirm</UButton>
          </div>
        </UForm>
      </UCard>
      </template>
    </UModal>

  </div>
</template>
