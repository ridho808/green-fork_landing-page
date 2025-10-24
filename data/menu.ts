import { menuItems, menuCategories, type MenuCategory } from '../constants/menu';

export function getMenuItems(category?: MenuCategory) {
  if (!category) {
    return Object.values(menuItems).flat();
  }
  return menuItems[category] || [];
}

export function getMenuCategories() {
  return menuCategories;
}

export function getMenuItemById(id: string) {
  return Object.values(menuItems).flat().find(item => item.id === id);
}

export function getMenuItemsByBadge(badge: string) {
  return Object.values(menuItems).flat().filter((item: any) => item.badge && item.badge === badge);
}

export function getMenuItemsByDietary(dietary: string) {
  return Object.values(menuItems).flat().filter((item: any) => 
    item.dietary && item.dietary.includes(dietary)
  );
}

export function getMenuItemCount(category?: MenuCategory) {
  return getMenuItems(category).length;
}

export function getFeaturedItems() {
  return Object.values(menuItems).flat().filter((item: any) => item.badge);
}

export function getSpicyItems() {
  return Object.values(menuItems).flat().filter((item: any) => item.spicy);
}

// Re-export MenuCategory type
export type { MenuCategory } from '../constants/menu';