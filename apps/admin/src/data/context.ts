import type { Repositories } from '@jardin-amores/core'
import { useOutletContext } from 'react-router'

export type RepoOutletContext = {
  repos: Repositories
  reload: () => void
}

export function useRepoOutlet() {
  return useOutletContext<RepoOutletContext>()
}