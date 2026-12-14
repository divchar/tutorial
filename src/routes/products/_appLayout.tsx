import AppLayout from '@/components/layouts/AppLayout'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/_appLayout')({
  component: () => {
    return <AppLayout />
  },
})
