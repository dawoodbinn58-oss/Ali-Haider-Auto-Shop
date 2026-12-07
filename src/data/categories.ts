import type { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-high-roof-covers',
    slug: 'high-roof-seat-covers',
    name: 'Hiace High Roof Seat Covers',
    tagline: 'Measured for Your Seat Rows',
    description:
      'Custom-fit leather-look, breathable fabric, and quilted seat covers for Toyota Hiace High Roof vans.',
    image: '/images/high-roof-van-seating.jpg',
    route: '/seat-covers?category=high-roof-seat-covers',
  },
  {
    id: 'cat-custom-poshish',
    slug: 'custom-seat-poshish',
    name: 'Custom Seat Poshish',
    tagline: 'Your Design, Hand-Finished',
    description:
      'Choose seat shapes, foam feel, two-tone panels, contrast piping, and stitching for a personal cabin.',
    image: '/images/custom-van-seat-design.jpg',
    route: '/car-poshish',
  },
  {
    id: 'cat-van-upholstery',
    slug: 'luxury-van-upholstery',
    name: 'Passenger Van Upholstery',
    tagline: 'Comfort Across Every Row',
    description:
      'Coordinated upholstery for Hiace passenger seating, armrests, side panels, and high-roof cabin interiors.',
    image: '/images/van-seat-poshish.jpg',
    route: '/shop?category=luxury-van-upholstery',
  },
  {
    id: 'cat-interior-trim',
    slug: 'high-roof-interior-trim',
    name: 'High Roof Interior Decoration',
    tagline: 'Ceiling, Panels & Finishing',
    description:
      'Coordinate roof lining, door panels, curtains, and trim with the custom seat upholstery.',
    image: '/images/high-roof-passenger-van.jpg',
    route: '/shop?category=high-roof-interior-trim',
  },
];
