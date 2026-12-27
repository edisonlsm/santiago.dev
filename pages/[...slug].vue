<template>
  <MDC v-if="markdown" :value="markdown" />
  <p v-else>Not found.</p>
</template>

<script setup lang="ts">
const route = useRoute()
const documents = useDocuments()
const markdown = computed(() => documents.value.get(route.path.slice(1).replace(/\/$/, '')))
</script>
