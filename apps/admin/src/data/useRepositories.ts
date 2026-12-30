import { getRepositories, type Repositories } from '@jardin-amores/core'
import { useCallback, useEffect, useState } from 'react'

export function useRepositories() {
  const [repos, setRepos] = useState<Repositories | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)

  const reload = useCallback(() => {
    setVersion((value) => value + 1)
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getRepositories()
      .then((value) => {
        if (!cancelled) setRepos(value)
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'No pudimos cargar los datos.',
          )
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [version])

  return { repos, loading, error, reload }
}