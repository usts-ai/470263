export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  seller: string;
  description: string;
  featured?: boolean;
}

export const categories = [
  { id: 1, name: 'Électronique', icon: '📱' },
  { id: 2, name: 'Mode', icon: '👕' },
  { id: 3, name: 'Maison', icon: '🏠' },
  { id: 4, name: 'Sport', icon: '⚽' },
  { id: 5, name: 'Beauté', icon: '💄' },
  { id: 6, name: 'Livres', icon: '📚' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Smartphone Premium 128GB',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop',
    category: 'Électronique',
    rating: 4.8,
    reviews: 234,
    seller: 'TechStore Pro',
    description: 'Smartphone dernier cri avec écran OLED et double caméra',
    featured: true,
  },
  {
    id: 2,
    name: 'Sac à dos Vintage Cuir',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
    category: 'Mode',
    rating: 4.6,
    reviews: 156,
    seller: 'Fashion Boutique',
    description: 'Sac à dos en cuir véritable, design rétro élégant',
    featured: true,
  },
  {
    id: 3,
    name: 'Enceinte Bluetooth Premium',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop',
    category: 'Électronique',
    rating: 4.9,
    reviews: 412,
    seller: 'AudioTech',
    description: 'Son haute fidélité, autonomie 20h, résistant à l\'eau',
    featured: true,
  },
  {
    id: 4,
    name: 'Montre Connectée Sport',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
    category: 'Sport',
    rating: 4.7,
    reviews: 289,
    seller: 'SportGear',
    description: 'Suivi fitness complet, GPS intégré, étanche',
    featured: true,
  },
  {
    id: 5,
    name: 'Lunettes de Soleil Design',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=800&fit=crop',
    category: 'Mode',
    rating: 4.5,
    reviews: 98,
    seller: 'Style Accessories',
    description: 'Protection UV 100%, monture légère et confortable',
    featured: false,
  },
  {
    id: 6,
    name: 'Cafetière Expresso Automatique',
    price: 349.99,
    originalPrice: 449.99,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=800&fit=crop',
    category: 'Maison',
    rating: 4.8,
    reviews: 167,
    seller: 'Home Essentials',
    description: 'Café professionnel à la maison, mousseur intégré',
    featured: true,
  },
  {
    id: 7,
    name: 'Tapis de Yoga Premium',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop',
    category: 'Sport',
    rating: 4.6,
    reviews: 203,
    seller: 'Wellness Store',
    description: 'Antidérapant, écologique, épaisseur 5mm',
    featured: false,
  },
  {
    id: 8,
    name: 'Parfum Signature Collection',
    price: 69.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop',
    category: 'Beauté',
    rating: 4.7,
    reviews: 145,
    seller: 'Beauty Luxe',
    description: 'Fragrance exclusive, tenue longue durée',
    featured: true,
  },
];
