<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mentees = ref<any[]>([])
const loading = ref(false)

const newMentee = ref({
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  memberId: ''
})

async function fetchMentees() {
  loading.value = true
  mentees.value = await $fetch('/api/admin/mentees')
  loading.value = false
}

async function addMentee() {
  if (!newMentee.value.email) return
  await $fetch('/api/admin/mentees', {
    method: 'POST',
    body: newMentee.value
  })
  newMentee.value = { firstName: '', lastName: '', email: '', company: '', memberId: '' }
  await fetchMentees()
}

onMounted(fetchMentees)
</script>

<template>
  <UContainer class="py-8">
    <h1 class="text-3xl font-bold mb-6">Manage Mentees</h1>

    <!-- Add Mentee Form -->
    <UCard class="mb-8 p-6">
      <h2 class="text-xl font-semibold mb-4">Add New Mentee</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UInput v-model="newMentee.firstName" placeholder="First Name" />
        <UInput v-model="newMentee.lastName" placeholder="Last Name" />
        <UInput v-model="newMentee.email" placeholder="Email" />
        <UInput v-model="newMentee.company" placeholder="Company" />
        <UInput v-model="newMentee.memberId" placeholder="Member ID" />
      </div>
      <UButton @click="addMentee" class="mt-4">Add Mentee</UButton>
    </UCard>

    <!-- Mentees Table -->
    <UCard class="p-6">
      <h2 class="text-xl font-semibold mb-4">Mentee List</h2>
      <UTable
        :rows="mentees"
        :loading="loading"
        :columns="[
          { key: 'firstName', label: 'First Name' },
          { key: 'lastName', label: 'Last Name' },
          { key: 'email', label: 'Email' },
          { key: 'company', label: 'Company' },
          { key: 'memberId', label: 'Member ID' }
        ]"
      />
    </UCard>
  </UContainer>
</template>
