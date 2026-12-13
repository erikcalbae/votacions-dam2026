import { useAppStore } from '@/stores/app'

const RETRY_DELAY = 3000
const EXPECTED_OPTIONS = 4

export default class WebSocketService {
  constructor(url) {
    this.url = url
    this.store = useAppStore()
    this.socket = null
    this.retryTimer = null
    this.closedByUser = false
  }

  connect() {
    if (this.socket && [WebSocket.CONNECTING, WebSocket.OPEN].includes(this.socket.readyState)) return

    this.closedByUser = false
    this.store.setConnectionState('connecting')

    try {
      const socket = new WebSocket(this.url)
      this.socket = socket

      socket.addEventListener('open', () => {
        this.store.setConnectionState('connected')
        clearTimeout(this.retryTimer)
      })

      socket.addEventListener('message', ({ data }) => this.receiveVotes(data))

      socket.addEventListener('error', () => {
        this.store.setConnectionState('disconnected')
      })

      socket.addEventListener('close', () => {
        if (this.socket === socket) this.socket = null
        this.store.setConnectionState('disconnected')
        if (!this.closedByUser) this.scheduleReconnect()
      })
    } catch (error) {
      this.store.setConnectionState('disconnected')
      this.scheduleReconnect()
      console.error('No s’ha pogut obrir el WebSocket:', error)
    }
  }

  receiveVotes(rawData) {
    try {
      const votes = JSON.parse(rawData)
      const validVotes = Array.isArray(votes)
        && votes.length === EXPECTED_OPTIONS
        && votes.every((count) => Number.isInteger(count) && count >= 0)

      if (!validVotes) throw new Error('El servidor ha enviat un recompte de vots no vàlid.')
      this.store.setVotos(votes)
    } catch (error) {
      console.error('No s’han pogut llegir els vots rebuts:', error)
    }
  }

  sendVote(optionIndex) {
    if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= EXPECTED_OPTIONS) return false
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return false

    this.socket.send(JSON.stringify({ vote: optionIndex }))
    return true
  }

  scheduleReconnect() {
    clearTimeout(this.retryTimer)
    if (this.closedByUser) return
    this.retryTimer = setTimeout(() => this.connect(), RETRY_DELAY)
  }

  disconnect() {
    this.closedByUser = true
    clearTimeout(this.retryTimer)
    this.retryTimer = null
    const socket = this.socket
    this.socket = null
    if (socket && socket.readyState < WebSocket.CLOSING) socket.close()
    this.store.setConnectionState('disconnected')
  }
}
