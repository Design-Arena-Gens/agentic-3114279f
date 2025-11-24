import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Suivi Solaire Automatique - Étude Complète',
  description: 'Mémoire d\'ingénieur sur le système de pilotage de panneaux solaires avec suivi bi-axial',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
