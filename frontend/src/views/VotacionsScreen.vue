<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import botoVotar from '@/components/botoVotar.vue'
import ChartComponent from '@/components/ChartComponent.vue'
import WebSocketService from '@/services/WebSocketService'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const store = useAppStore()
const options = ref(['Opció 1', 'Opció 2', 'Opció 3', 'Opció 4'])
const wsService = ref(null)
const totalVotes = computed(() => store.votos.reduce((sum, votes) => sum + votes, 0))
const canVote = computed(() => store.connectionState === 'connected')

onMounted(() => {
  if (!store.isLoggedIn) {
    alert('Inicia sessió abans d’accedir a les votacions.')
    router.replace('/')
    return
  }

  const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
  const defaultUrl = window.location.protocol === 'file:'
    ? 'ws://localhost:3000'
    : `${protocol}://${window.location.host}/ws`
  const url = import.meta.env.VITE_WS_URL || defaultUrl
  wsService.value = new WebSocketService(url)
  wsService.value.connect()
})

onUnmounted(() => wsService.value?.disconnect())

function registrarVot(optionIndex) {
  if (!wsService.value?.sendVote(optionIndex)) {
    console.warn('El vot no s’ha enviat perquè la connexió no està disponible.')
  }
}

function tancarSessio() {
  store.setLoginInfo({ loggedIn: false, username: '', image: '' })
  router.replace('/')
}
</script>

<template>
  <main class="voting-page">
    <v-container class="voting-shell">
      <header class="page-header">
        <div>
          <h1>Votacions</h1>
        </div>
        <div class="user-tools">
          <v-chip
            :color="canVote ? 'success' : 'warning'"
            variant="tonal"
            prepend-icon="mdi-access-point"
          >
            {{ canVote ? 'Connectat' : 'Connectant…' }}
          </v-chip>
          <v-btn variant="text" prepend-icon="mdi-logout" @click="tancarSessio">
            Sortir
          </v-btn>
        </div>
      </header>

      <v-row class="summary-row" align="stretch">
        <v-col cols="12" md="8">
          <section class="panel chart-panel">
            <div class="section-heading">
              <div>
                <h2>Resultats en temps real</h2>
                <p>Les dades s’actualitzen quan el servidor rep un vot.</p>
              </div>
              <div class="total-badge">
                <strong>{{ totalVotes }}</strong>
                <span>vots totals</span>
              </div>
            </div>
            <ChartComponent />
          </section>
        </v-col>
        <v-col cols="12" md="4">
          <section class="panel options-panel">
            <div class="section-heading">
              <div>
                <h2>La teva elecció</h2>
                <p>Prem el botó de l’opció que prefereixis.</p>
              </div>
            </div>
            <div class="option-list">
              <botoVotar
                v-for="(option, index) in options"
                :key="option"
                :vote-count="store.votos[index]"
                :id-option="index"
                :disabled="!canVote"
                @votar="registrarVot"
              >
                {{ option }}
              </botoVotar>
            </div>
          </section>
        </v-col>
      </v-row>
    </v-container>
  </main>
</template>

<style scoped>
.voting-page { min-height: 100vh; background: #f3f6f7; color: #18343a; }
.voting-shell { max-width: 1240px; padding-top: 40px; padding-bottom: 32px; }
.page-header, .user-tools, .section-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.page-header { margin-bottom: 28px; }
.eyebrow { margin: 0 0 8px; color: #147d78; font-size: .75rem; font-weight: 800; letter-spacing: .14em; }
h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.05; }
.intro, .section-heading p { margin: 8px 0 0; color: #667b80; }
.panel { height: 100%; padding: 24px; border: 1px solid #e1e9e9; border-radius: 20px; background: #fff; box-shadow: 0 12px 30px #18343a0a; }
h2 { margin: 0; font-size: 1.15rem; }
.total-badge { display: grid; min-width: 88px; padding: 9px 14px; border-radius: 14px; background: #e8f4f2; text-align: center; }
.total-badge strong { color: #147d78; font-size: 1.4rem; }
.total-badge span { color: #667b80; font-size: .72rem; }
.option-list { display: grid; gap: 12px; margin-top: 24px; }
.page-footer { padding-top: 20px; color: #667b80; font-size: .85rem; text-align: right; }
@media (max-width: 600px) { .page-header, .section-heading { align-items: flex-start; flex-direction: column; } .user-tools { width: 100%; justify-content: flex-start; } .panel { padding: 18px; } }
</style>


