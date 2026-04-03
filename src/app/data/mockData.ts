import { Product, Review } from '../types';

// Mock product data for the e-commerce store
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1713618651165-a3cf7f85506c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFkcGhvbmVzJTIwYmxhY2t8ZW58MXx8fHwxNzc0NTIwMzgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'
    ],
    rating: 4.8,
    reviewCount: 245,
    inStock: true,
    stock: 45,
    featured: true,
    tags: ['wireless', 'noise-cancelling', 'premium']
  },
  {
    id: '2',
    name: 'True Wireless Earbuds Pro',
    description: 'Compact wireless earbuds with crystal-clear sound, touch controls, and IPX7 water resistance. Includes wireless charging case with 24-hour battery life.',
    price: 149.99,
    originalPrice: 199.99,
    category: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1695634463848-4db4e47703a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHMlMjB3aGl0ZXxlbnwxfHx8fDE3NzQ0OTYyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800'
    ],
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    stock: 67,
    featured: true,
    tags: ['wireless', 'waterproof', 'compact']
  },
  {
    id: '3',
    name: 'Smart Fitness Watch Ultra',
    description: 'Advanced fitness tracking smartwatch with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Compatible with iOS and Android.',
    price: 399.99,
    category: 'Wearables',
    images: [
      'https://images.unsplash.com/photo-1668760180303-fcfe2b899e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNoJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzQ0NDUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
    ],
    rating: 4.7,
    reviewCount: 312,
    inStock: true,
    stock: 28,
    featured: true,
    tags: ['fitness', 'smartwatch', 'health']
  },
  {
    id: '4',
    name: 'MacBook Pro 14" M3',
    description: 'Powerful laptop with M3 chip, 16GB RAM, 512GB SSD, stunning Liquid Retina XDR display. Perfect for professionals and creators.',
    price: 1999.99,
    category: 'Computers',
    images: [
      'https://images.unsplash.com/photo-1637329428580-8fddec26fa67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHNpbHZlcnxlbnwxfHx8fDE3NzQ1NTI1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'
    ],
    rating: 4.9,
    reviewCount: 567,
    inStock: true,
    stock: 12,
    featured: true,
    tags: ['laptop', 'professional', 'high-performance']
  },
  {
    id: '5',
    name: 'Flagship Smartphone 5G',
    description: '6.7" OLED display, 256GB storage, triple camera system with 108MP main sensor, 5G connectivity, and all-day battery life.',
    price: 899.99,
    originalPrice: 1099.99,
    category: 'Mobile',
    images: [
      'https://images.unsplash.com/photo-1741061963623-24ad9b3c0f8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzc0NTI2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
    ],
    rating: 4.5,
    reviewCount: 423,
    inStock: true,
    stock: 34,
    tags: ['smartphone', '5G', 'camera']
  },
  {
    id: '6',
    name: 'Professional DSLR Camera',
    description: '24.2MP full-frame sensor, 4K video recording, dual card slots, weather-sealed body. Ideal for professional photography.',
    price: 2499.99,
    category: 'Cameras',
    images: [
      'https://images.unsplash.com/photo-1729655669048-a667a0b01148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzQ1MDIyMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800'
    ],
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    stock: 8,
    tags: ['camera', 'professional', 'photography']
  },
  {
    id: '7',
    name: 'Portable Bluetooth Speaker',
    description: 'Powerful 360° sound, 20-hour battery, waterproof design, and built-in microphone. Perfect for outdoor adventures.',
    price: 129.99,
    originalPrice: 179.99,
    category: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1674303324806-7018a739ed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzc0NTA2MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800'
    ],
    rating: 4.4,
    reviewCount: 298,
    inStock: true,
    stock: 56,
    tags: ['speaker', 'waterproof', 'portable']
  },
  {
    id: '8',
    name: 'RGB Mechanical Gaming Keyboard',
    description: 'Mechanical switches, customizable RGB lighting, programmable keys, aluminum frame, and anti-ghosting technology.',
    price: 159.99,
    category: 'Gaming',
    images: [
      'https://images.unsplash.com/photo-1645802106095-765b7e86f5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBrZXlib2FyZCUyMHJnYnxlbnwxfHx8fDE3NzQ0NDgyMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'
    ],
    rating: 4.7,
    reviewCount: 387,
    inStock: true,
    stock: 43,
    tags: ['gaming', 'RGB', 'mechanical']
  }
];

// Mock reviews data
export const mockReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: 'user1',
    userName: 'Sarah Johnson',
    rating: 5,
    comment: 'Absolutely amazing headphones! The noise cancellation is top-notch and the sound quality is incredible. Worth every penny!',
    date: '2026-03-15',
    helpful: 23
  },
  {
    id: '2',
    productId: '1',
    userId: 'user2',
    userName: 'Mike Chen',
    rating: 4,
    comment: 'Great headphones overall. Battery life is excellent. Only minor complaint is they can feel a bit tight after long use.',
    date: '2026-03-10',
    helpful: 12
  },
  {
    id: '3',
    productId: '2',
    userId: 'user3',
    userName: 'Emily Rodriguez',
    rating: 5,
    comment: 'Best earbuds I\'ve ever owned! Perfect fit, great sound, and the charging case is super convenient.',
    date: '2026-03-20',
    helpful: 34
  },
  {
    id: '4',
    productId: '3',
    userId: 'user4',
    userName: 'David Kim',
    rating: 5,
    comment: 'This watch has transformed my fitness routine. The tracking is accurate and the battery lasts even longer than advertised!',
    date: '2026-03-18',
    helpful: 28
  },
  {
    id: '5',
    productId: '4',
    userId: 'user5',
    userName: 'Jessica Taylor',
    rating: 5,
    comment: 'The M3 chip is incredibly fast! This laptop handles everything I throw at it. The display is stunning too.',
    date: '2026-03-12',
    helpful: 45
  }
];

// Product categories
export const categories = [
  { name: 'Audio', count: 3, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
  { name: 'Wearables', count: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
  { name: 'Computers', count: 1, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800' },
  { name: 'Mobile', count: 1, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800' },
  { name: 'Cameras', count: 1, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800' },
  { name: 'Gaming', count: 1, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800' }
];
