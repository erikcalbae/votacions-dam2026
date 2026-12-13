import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const loginInfo = ref({ loggedIn: false, username: '', image: '' })
  const votos = ref([0, 0, 0, 0])
  const connectionState = ref('disconnected')
  const isLoggedIn = computed(() => loginInfo.value.loggedIn)

  function setLoginInfo(info) {
    loginInfo.value = { ...info }
  }

  function setVotos(votes) {
    votos.value = [...votes]
  }

  function setConnectionState(state) {
    connectionState.value = state
  }

  return { loginInfo, votos, connectionState, isLoggedIn, setLoginInfo, setVotos, setConnectionState }
})
