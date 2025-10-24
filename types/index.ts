// Menu Types
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  ingredients: string[];
  dietary: string[];
  prepTime: string;
  spicy: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
}

// Gallery Types
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  title?: string;
  description?: string;
}

// Form Types
export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Component Props Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface NavigationProps {
  className?: string;
}

export interface HeroProps {
  className?: string;
}

// Animation Types
export interface AnimationProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale';
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;