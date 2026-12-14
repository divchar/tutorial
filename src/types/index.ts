export interface Products {
  id: string
  name: string
  brief: string
  description: string
  price: number
  sale: number
  quantity: number
  isOnSale: boolean
  category: string
  image: string
  brand_id?: string | Branding
  tags?: (string | Tag)[]
}

export interface NavLinksProps {
  listClass: string
  linkClass: string
  activeClass?: string
  onNavigate?: () => void
}

export interface Tag {
  id: string
  name: string
  description: string
  Products: [] //Many to Many
}

export interface Branding {
  id: string
  name: string
  description: string
  Products: [] // One To Many
}
