import { useCallback, useEffect, useState } from 'react'
import { readJsonFile, writeJsonFile } from '../lib/github'

type Status = 'idle' | 'loading' | 'ready' | 'error'

export function useJsonResource<T>(path: string, fallback: T) {
  const [data, setData] = useState<T>(fallback)
  const [sha, setSha] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  const load = useCallback(async () => {
    setStatus('loading')
    setError(null)
    try {
      const file = await readJsonFile<T>(path)
      setData(file.data ?? fallback)
      setSha(file.sha)
      setStatus('ready')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement')
      setStatus('error')
    }
    // fallback is a stable default per call site; re-running load should not
    // depend on its identity
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path])

  useEffect(() => {
    load()
  }, [load])

  const save = useCallback(
    async (next: T, commitMessage: string) => {
      setSaveMessage(null)
      const newSha = await writeJsonFile(path, next, sha, commitMessage)
      setSha(newSha)
      setData(next)
      setSaveMessage('Enregistré. Le site se redéploie automatiquement dans 1 à 2 minutes.')
      return newSha
    },
    [path, sha],
  )

  return { data, setData, status, error, save, saveMessage, setSaveMessage, reload: load }
}
