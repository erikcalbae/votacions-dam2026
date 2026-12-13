<script setup>
const props = defineProps({
  voteCount: { type: Number, required: true },
  idOption: { type: Number, required: true },
  disabled: { type: Boolean, default: false },
})
const emit = defineEmits(['votar'])
</script>

<template>
  <v-card class="vote-card" variant="outlined">
    <div class="vote-copy">
      <v-card-title><slot /></v-card-title>
      <v-card-subtitle>{{ props.voteCount }} {{ props.voteCount === 1 ? 'vot' : 'vots' }}</v-card-subtitle>
    </div>
    <v-btn
      color="teal-darken-2"
      variant="tonal"
      prepend-icon="mdi-vote"
      :disabled="props.disabled"
      @click="emit('votar', props.idOption)"
    >
      Votar
    </v-btn>
  </v-card>
</template>

<style scoped>
.vote-card { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; border-color: #e1e9e9; border-radius: 14px; }
.vote-copy { min-width: 0; }
.vote-card :deep(.v-card-title) { padding: 8px 4px 2px; font-size: 1rem; font-weight: 700; }
.vote-card :deep(.v-card-subtitle) { padding: 0 4px 7px; color: #6a7f83; }
</style>
