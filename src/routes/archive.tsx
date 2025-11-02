import { createFileRoute } from '@tanstack/react-router'
import Archive from '../views/pages/Archive'

export const Route = createFileRoute('/archive')({
  component: Archive,
})
