import { create } from 'zustand'
import * as gh from '../lib/github'

interface AuthState {
  githubConnected: boolean
  githubChecking: boolean
  githubError: string | null
  connectGithub: (token: string) => Promise<void>
  disconnectGithub: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  githubConnected: !!gh.getGithubToken(),
  githubChecking: false,
  githubError: null,
  connectGithub: async (token) => {
    set({ githubChecking: true, githubError: null })
    gh.setGithubToken(token)
    try {
      await gh.checkRepoAccess()
      set({ githubConnected: true, githubChecking: false })
    } catch (err) {
      gh.clearGithubToken()
      set({
        githubConnected: false,
        githubChecking: false,
        githubError: err instanceof Error ? err.message : 'Connexion refusée',
      })
    }
  },
  disconnectGithub: () => {
    gh.clearGithubToken()
    set({ githubConnected: false })
  },
}))
