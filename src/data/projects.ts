import { getAssetPath } from '@/utils/assets'

export interface StatItem {
  value: number
  suffix: string
  label: string
}

export const weddingStats: StatItem[] = [
  { value: 500, suffix: '+', label: 'Guests Hosted' },
  { value: 23, suffix: '', label: 'Vendor Teams Coordinated' },
  { value: 3, suffix: '', label: 'Day Multi-Event Production' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
]

export const weddingPhotos = [
  { title: 'Open-air ceremony', image: getAssetPath('/images/EventLayoutReal.jpg'), position: '50% 88%' },
  { title: 'Courtyard reception', image: getAssetPath('/images/ReceptionCourtyard.jpg'), position: '50% 50%' },
  { title: 'Hanging fabric installation', image: getAssetPath('/images/DecorInstallation.jpg'), position: '50% 30%' },
]

export const moodBoards = [
  'Haldi on the Lawn',
  'Colour Palette & Inspiration',
  'Entrance',
  'Lounge Area',
  'Bar',
  'Haldi Under the Tree',
  'Lawn Seating',
  'Buffet & Seating',
  'Petal & Gift Station',
].map((title, index) => ({
  id: index + 1,
  title,
  image: getAssetPath(`/images/haldi-${index + 1}.jpg`),
}))
