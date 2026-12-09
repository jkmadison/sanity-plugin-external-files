import { type SanityClient, useClient } from 'sanity'

export const useSanityClient = (): SanityClient =>
  useClient({ apiVersion: '2023-07-05' })
