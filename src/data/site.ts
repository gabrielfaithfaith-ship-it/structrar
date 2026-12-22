export const brand = {
  name: 'Structrar',
  tagline: 'Construction intelligence, grounded in evidence.',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
}

export const navItems = [
  { label: 'Platform', to: '/platform' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Plans and Subscription', to: '/plans' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
