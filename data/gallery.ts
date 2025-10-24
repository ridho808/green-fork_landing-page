import { getMenuItems } from './menu';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  title?: string;
  description?: string;
  price?: string;
  badge?: string;
  ingredients?: string[];
}

export function getGalleryImages() {
  const menuItems = getMenuItems();
  
  return menuItems.map((item: any) => ({
    id: item.id,
    src: item.image,
    alt: item.name,
    category: item.id.split('-')[0], // Extract category from ID
    title: item.name,
    description: item.description,
    price: item.price ? `$${item.price}` : undefined,
    badge: item.badge,
    ingredients: item.ingredients,
  }));
}

export function getGalleryCategories() {
  const images = getGalleryImages();
  const categories = [...new Set(images.map(img => img.category))];
  
  return [
    { id: 'all', name: 'All Menu' },
    ...categories.map(cat => ({
      id: cat,
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
    })),
  ];
}

export function getGalleryImagesByCategory(category: string) {
  if (category === 'all') {
    return getGalleryImages();
  }
  
  return getGalleryImages().filter(img => img.category === category);
}