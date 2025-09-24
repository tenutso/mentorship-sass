<script setup lang="ts">
</script>

<template>
  <UContainer class="py-8">
    <h1 class="text-3xl font-bold mb-8">Admin Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Primary Categories -->
      <UCard class="flex flex-col justify-between p-4">
        <div>
          <h2 class="text-xl font-semibold mb-2">Primary Categories</h2>
          <p class="text-gray-500 text-sm">Manage primary categories for mentors.</p>
        </div>
        <ULink
          to="/admin/primary-categories"
          class="mt-4 py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 text-center"
        >
          Manage
        </ULink>
      </UCard>

      <!-- Secondary Categories -->
      <UCard class="flex flex-col justify-between p-4">
        <div>
          <h2 class="text-xl font-semibold mb-2">Secondary Categories</h2>
          <p class="text-gray-500 text-sm">Manage secondary categories for mentors.</p>
        </div>
        <ULink
          to="/admin/secondary-categories"
          class="mt-4 py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 text-center"
        >
          Manage
        </ULink>
      </UCard>

      <!-- Mentors -->
      <UCard class="flex flex-col justify-between p-4">
        <div>
          <h2 class="text-xl font-semibold mb-2">Mentors</h2>
          <p class="text-gray-500 text-sm">Add or edit mentor profiles and assign categories.</p>
        </div>
        <ULink
          to="/admin/mentors"
          class="mt-4 py-2 px-4 bg-green-600 text-white rounded hover:bg-green-700 text-center"
        >
          Manage
        </ULink>
      </UCard>

      <!-- Mentees -->
      <UCard class="flex flex-col justify-between p-4">
        <div>
          <h2 class="text-xl font-semibold mb-2">Mentees</h2>
          <p class="text-gray-500 text-sm">View or manage mentee profiles.</p>
        </div>
        <ULink
          to="/admin/mentees"
          class="mt-4 py-2 px-4 bg-purple-600 text-white rounded hover:bg-purple-700 text-center"
        >
          Manage
        </ULink>
      </UCard>
    </div>
  </UContainer>
</template>
