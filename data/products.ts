export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'stationery' | 'office' | 'school';
  rating?: number;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Premium Notebooks',
    price: 199,
    image: '/images/notebooks.png',
    description: 'Thick, smooth paper in a hard cover. For notes, minutes and journals.',
    category: 'stationery',
    rating: 4.8,
    badge: 'Popular'
  },
  {
    id: 2,
    name: 'Artist Color Pencils',
    price: 499,
    image: '/images/colorPencils.png',
    description: 'Soft-core pencils that lay down even colour and blend well.',
    category: 'stationery',
    rating: 4.9,
    badge: 'New'
  },
  {
    id: 3,
    name: 'Desk Organizers',
    price: 249,
    image: '/images/deskOrganisers.png',
    description: 'Holds pens, files and small items so the desk stays clear.',
    category: 'office',
    rating: 4.7,
    badge: 'Trending'
  },
  {
    id: 4,
    name: 'School Backpacks',
    price: 799,
    image: '/images/bags.png',
    description: 'Strong stitching and padded straps, sized for school books.',
    category: 'school',
    rating: 5.0,
    badge: 'Best Seller'
  },
  {
    id: 5,
    name: 'Premium Pens Set',
    price: 299,
    image: '/images/notebooks.png',
    description: 'Pens that write smoothly without skipping or smudging.',
    category: 'stationery'
  },
  {
    id: 6,
    name: 'Art Supplies Kit',
    price: 899,
    image: '/images/colorPencils.png',
    description: 'Paints, brushes, pencils and paper in one box.',
    category: 'stationery'
  },
  {
    id: 7,
    name: 'Sticky Notes Pack',
    price: 149,
    image: '/images/deskOrganisers.png',
    description: 'Bright notes that stick firmly and peel off cleanly.',
    category: 'office'
  },
  {
    id: 8,
    name: 'Office Supplies Bundle',
    price: 1299,
    image: '/images/deskOrganisers.png',
    description: 'Pens, clips, staplers and notepads for a new desk, in one pack.',
    category: 'office'
  },
  {
    id: 9,
    name: 'Student Notebook Set',
    price: 299,
    image: '/images/notebooks.png',
    description: 'A set of ruled notebooks, one for each subject.',
    category: 'school'
  },
  {
    id: 10,
    name: 'Geometry Box',
    price: 199,
    image: '/images/deskOrganisers.png',
    description: 'Compass, protractor, set squares, ruler and divider in a metal box.',
    category: 'school'
  },
  {
    id: 11,
    name: 'Whiteboard Markers',
    price: 199,
    image: '/images/colorPencils.png',
    description: 'Dark, even lines that wipe off cleanly.',
    category: 'office'
  },
  {
    id: 12,
    name: 'Art & Craft Set',
    price: 899,
    image: '/images/colorPencils.png',
    description: 'Coloured paper, glue, scissors and crayons for school projects.',
    category: 'school'
  },
  {
    id: 13,
    name: 'File Folders Pack',
    price: 349,
    image: '/images/notebooks.png',
    description: 'Sturdy folders for filing and carrying documents.',
    category: 'office'
  },
  {
    id: 14,
    name: 'Colored Pencils (36)',
    price: 599,
    image: '/images/colorPencils.png',
    description: 'Thirty-six shades in one tin.',
    category: 'stationery'
  }
];

// Featured products for home page
export const featuredProducts: Product[] = products.filter(p => p.badge).slice(0, 4);

// Products by category
export const getProductsByCategory = (category: Product['category']) => {
  return products.filter(p => p.category === category);
};
