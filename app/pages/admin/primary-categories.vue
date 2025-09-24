<script setup lang="ts">
import { ref, onMounted } from 'vue'

const categories = ref([])
const newCategory = ref("")

async function loadCategories() {
  categories.value = await $fetch('/api/categories?type=PRIMARY')
}

async function addCategory() {
  if (!newCategory.value) return
  await $fetch('/api/categories', {
    method: 'POST',
    body: { name: newCategory.value, type: 'PRIMARY' }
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
    <h1 class="text-2xl font-bold mb-6">Primary Categories</h1>

    <UFormField label="New Primary Category" class="mb-4">
  <div class="flex gap-2">
    <UInput v-model="newCategory.name" placeholder="Name" />
    <UInput type="number" v-model.number="newCategory.sort" placeholder="Sort" class="w-24" />
    <UButton @click="addCategory">Add</UButton>
  </div>
</UFormField>

    <UTable :rows="categories" :columns="[{ key: 'name', label: 'Category' }, { key: 'actions', label: 'Actions' }]">
      <template #actions="{ row }">
        <UButton size="xs" @click="deleteCategory(row.id)">
          Delete
        </UButton>
      </template>
    </UTable>
  </UContainer>
</template>

