import { createFileRoute } from '@tanstack/react-router'
import Inbox from '../views/pages/Inbox'

export const Route = createFileRoute('/inbox')({
  component: Inbox,
})
