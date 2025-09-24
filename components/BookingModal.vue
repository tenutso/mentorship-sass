<script setup lang="ts">
import { z } from "zod";
import axios from "axios";

const schema = z.object({
  mentorId: z.string().nonempty(),
  startLocal: z.string(),
  endLocal: z.string()
});

function onSubmit(values: any) {
  axios.post("/api/bookings", {
    ...values,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  }).then(res => alert("Booking confirmed!"));
}
</script>

<template>
<UForm :schema="schema" @submit="onSubmit">
  <UFormField name="mentorId" label="Mentor" type="select" :options="[{label:'John Doe', value:'1'}]" />
  <UFormField name="startLocal" label="Start Time" type="datetime-local" />
  <UFormField name="endLocal" label="End Time" type="datetime-local" />
  <UButton type="submit">Book Session</UButton>
</UForm>
</template>