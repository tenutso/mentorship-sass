<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mentors = ref<any[]>([])
const loading = ref(false)

const primaryCategories = ref<any[]>([])
const secondaryCategories = ref<any[]>([])

const newMentor = ref({
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  memberId: '',
  primaryCategoryId: '',
  secondaryCategoryId: ''
})

async function fetchMentors() {
  loading.value = true
  mentors.value = await $fetch('/api/admin/mentors')
  loading.value = false
}

async function fetchCategories() {
  primaryCategories.value = await $fetch('/api/primary-categories')
  secondaryCategories.value = await $fetch('/api/secondary-categories')
}

async function addMentor() {
  if (!newMentor.value.email || !newMentor.value.primaryCategoryId) return
  await $fetch('/api/admin/mentors', {
    method: 'POST',
    body: newMentor.value
  })
  newMentor.value = {
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    memberId: '',
    primaryCategoryId: '',
    secondaryCategoryId: ''
  }
  await fetchMentors()
}

onMounted(async () => {
  await fetchCategories()
  await fetchMentors()
})
</script>

<template>
  <UContainer class="py-8">
    <h1 class="text-3xl font-bold mb-6">Manage Mentors</h1>

    <!-- Add Mentor Form -->
    <UCard class="mb-8 p-6">
      <h2 class="text-xl font-semibold mb-4">Add New Mentor</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UInput v-model="newMentor.firstName" placeholder="First Name" />
        <UInput v-model="newMentor.lastName" placeholder="Last Name" />
        <UInput v-model="newMentor.email" placeholder="Email" />
        <UInput v-model="newMentor.company" placeholder="Company" />
        <UInput v-model="newMentor.memberId" placeholder="Member ID" />

        <USelect
          :options="primaryCategories.map(c => ({ label: c.name, value: c.id }))"
          v-model="newMentor.primaryCategoryId"
          placeholder="Select Primary Category"
        />

        <USelect
          :options="secondaryCategories.map(c => ({ label: c.name, value: c.id }))"
          v-model="newMentor.secondaryCategoryId"
          placeholder="Select Secondary Category"
        />
      </div>
      <UButton @click="addMentor" class="mt-4">Add Mentor</UButton>
    </UCard>

    <!-- Mentors Table -->
    <UCard class="p-6">
      <h2 class="text-xl font-semibold mb-4">Mentor List</h2>
      <UTable
        :rows="mentors"
        :loading="loading"
        :columns="[
          { key: 'firstName', label: 'First Name' },
          { key: 'lastName', label: 'Last Name' },
          { key: 'email', label: 'Email' },
          { key: 'company', label: 'Company' },
          { key: 'memberId', label: 'Member ID' },
          { key: 'primaryCategory', label: 'Primary Category' },
          { key: 'secondaryCategory', label: 'Secondary Category' }
        ]"
      />
    </UCard>
  </UContainer>
</template>
