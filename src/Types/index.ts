
export interface ImageSet {
  png?: string
  webp?: string
  portrait?: string
  landscape?: string
}

export interface Destination {
  name: string
  images: ImageSet
  description: string
  distance: string
  travel: string
}

export interface CrewMember {
  name: string
  images: ImageSet
  role: string
  bio: string
}

export interface Technology {
  name: string
  images: ImageSet
  description: string
}

export interface SpaceData {
  destinations: Destination[]
  crew: CrewMember[]
  technology: Technology[]
}
