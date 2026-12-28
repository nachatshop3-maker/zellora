import { useState, type ReactNode } from 'react'
import { useAuthStore } from '../store/authStore'
import { Button, Card, StatusMessage, inputClass } from './ui'

export default function GithubGate({ children }: { children: ReactNode }) {
  const { githubConnected, githubChecking, githubError, connectGithub } = useAuthStore()
  const [token, setToken] = useState('')

  if (githubConnected) return <>{children}</>

  return (
    <Card className="max-w-xl">
      <h2 className="mb-2 text-lg font-semibold text-espresso">Connexion GitHub</h2>
      <p className="mb-4 text-sm text-walnut">
        1. Allez sur{' '}
        <a
          className="underline"
          href="https://github.com/settings/personal-access-tokens/new"
          target="_blank"
          rel="noopener"
        >
          github.com/settings/personal-access-tokens/new
        </a>
        .<br />
        2. « Resource owner » : <strong>nachatshop3-maker</strong>. « Repository access » : <strong>zellora</strong> uniquement.
        <br />
        3. « Permissions » → « Contents » : <strong>Read and write</strong>.<br />
        4. Générez le jeton, copiez-le (il commence par <code>github_pat_</code>) et collez-le ci-dessous.
      </p>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          connectGithub(token)
        }}
      >
        <input
          className={inputClass + ' flex-1'}
          type="password"
          placeholder="github_pat_…"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          autoComplete="off"
        />
        <Button type="submit" disabled={githubChecking || !token}>
          {githubChecking ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>
      {githubError && <StatusMessage kind="err">{githubError}</StatusMessage>}
    </Card>
  )
}
