<script setup lang="ts">
import { ref, onMounted } from 'vue'

const categories = ref([])
const newCategory = ref("")

async function loadCategories() {
  categories.value = await $fetch('/api/categories?type=SECONDARY')
}

async function addCategory() {
  if (!newCategory.value) return
  await $fetch('/api/categories', {
    method: 'POST',
    body: { name: newCategory.value, type: 'SECONDARY' }
  })
  newCategory.value = ""
  loadCategories()
}

async function deleteCategory(id: string) {
  await $fetch(`/api/categories/${id}`, { method: 'DELETE' })
  loadCategories()
}

onMounted(loadCategories)
</script>

<template>
  <UContainer class="py-8">
    <h1 class="text-2xl font-bold mb-6">Secondary Categories</h1>

    <UFormGroup label="New Secondary Category" class="mb-4">
  <div class="flex gap-2">
    <UInput v-model="newCategory.name" placeholder="Name" />
    <UInput type="number" v-model.number="newCategory.sort" placeholder="Sort" class="w-24" />
    <UButton @click="addCategory">Add</UButton>
  </div>
</UFormGroup>

    <UTable :rows="categories" :columns="[{ id:'id', key: 'name', label: 'Category' }, { id:'id', key: 'actions', label: 'Actions' }]">
      <template #actions="{ row }">
        <UButton size="xs" @click="deleteCategory(row.id)">
          Delete
        </UButton>
      </template>
    </UTable>
  </UContainer>
</template>
