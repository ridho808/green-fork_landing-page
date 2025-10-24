# GreenFork Restaurant Landing Page

A modern, professional restaurant landing page built with Next.js, TypeScript, and Tailwind CSS. Features a dark theme with emerald green accents, responsive design, and comprehensive menu management system.

## 🌟 Features

- **Modern Dark Theme**: Professional design with emerald green accents
- **Responsive Design**: Optimized for all screen sizes
- **Menu Management**: Easy-to-update menu system with categories
- **Reservation System**: Integrated reservation modal with form validation
- **Gallery**: Beautiful food gallery with filtering
- **Animations**: Smooth scroll animations and micro-interactions
- **TypeScript**: Full type safety throughout the application
- **Professional Structure**: Organized for easy maintenance and scaling

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
greenfork/
├── app/                    # Next.js App Router
├── components/             # React components
│   ├── common/            # Reusable UI components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   └── sections/          # Page sections
├── config/                # Configuration files
├── constants/             # Application constants
├── data/                  # Data management
├── docs/                  # Documentation
├── hooks/                 # Custom React hooks
├── lib/                   # Library utilities
├── styles/                # Styling system
├── types/                 # TypeScript definitions
├── utils/                 # Utility functions
└── public/                # Static assets
```

## 📝 Easy Content Management

### 🍽️ Updating Menu Items

Edit `constants/menu.ts` to add, remove, or modify menu items:

```typescript
{
  id: 'new-dish',
  name: 'New Dish',
  description: 'Delicious description',
  price: 25,
  image: '/images/dishes/category/new-dish-800.jpg',
  badge: 'Special',
  ingredients: ['Ingredient 1', 'Ingredient 2'],
  dietary: ['Vegan', 'Gluten-Free'],
  prepTime: '20 min',
  spicy: false,
}
```

### 🎨 Customizing Theme

Edit `styles/theme.ts` to customize colors, typography, and spacing:

```typescript
colors: {
  primary: {
    500: '#22c55e', // Change main brand color
  },
}
```

### 📞 Updating Contact Info

Edit `config/site.ts` to update restaurant information:

```typescript
export const contactInfo = {
  phone: "+1 (555) 123-4567",
  email: "hello@greenfork.com",
  address: "Your Address",
}
```

## 🛠️ Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 📚 Documentation

- [Project Structure](./docs/PROJECT_STRUCTURE.md) - Detailed explanation of the project architecture
- [Setup Guide](./docs/SETUP_GUIDE.md) - Step-by-step setup and customization guide

## 🎯 Key Components

### Sections
- **Hero**: Eye-catching hero section with call-to-action
- **About**: Restaurant story and information
- **Menu**: Tabbed menu with categories and filtering
- **Gallery**: Food gallery with modal views
- **Testimonials**: Customer reviews and ratings
- **Contact**: Contact form and reservation system

### Features
- **Navigation**: Sticky navigation with mobile menu
- **Footer**: Comprehensive footer with links and info
- **Reservation Modal**: Advanced reservation form with validation
- **Menu Popover**: Quick menu preview modal

## 🎨 Design System

- **Colors**: Dark neutral theme with emerald green accents
- **Typography**: Cormorant Garamond serif for headings, Inter sans-serif for body
- **Spacing**: Consistent spacing scale using Tailwind
- **Animations**: Smooth scroll animations and hover effects

## 📱 Responsive Design

- **Mobile**: Optimized for screens 320px and up
- **Tablet**: Enhanced layout for 768px and up
- **Desktop**: Full experience for 1024px and up
- **Large**: Optimized for 1280px and up

## 🔧 Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **Next.js Image**: Optimized image handling

## 🚀 Deployment

The application is optimized for deployment on platforms like:

- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- **Any static hosting**

## 🤝 Contributing

1. Follow the existing code style and conventions
2. Use TypeScript for all new code
3. Update documentation for new features
4. Test on multiple screen sizes
5. Ensure accessibility compliance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ for modern restaurant websites