import type { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-leather',
    slug: 'leather-seat-covers',
    name: 'Leather Seat Covers',
    tagline: 'Perforated & Diamond-Quilted Luxury',
    description:
      'High-grade automotive PU, Nappa-finish, and breathable perforated leather seat covers tailored for Pakistani weather.',
    image: '/images/leather-black-cabin.jpg',
    route: '/seat-covers?category=leather-seat-covers',
  },
  {
    id: 'cat-fabric',
    slug: 'fabric-seat-covers',
    name: 'Fabric Seat Covers',
    tagline: 'Breathable All-Season Comfort',
    description:
      'Cool-touch 3D air-mesh, jacquard weave, and Alcantara-style fabric covers built for Multan summer heat.',
    image: '/images/mercedes-black-seats.jpg',
    route: '/seat-covers?category=fabric-seat-covers',
  },
  {
    id: 'cat-custom',
    slug: 'custom-seat-covers',
    name: 'Custom Seat Covers',
    tagline: 'Made-to-Measure Stitching & Piping',
    description:
      'Bespoke two-tone patterns, contrast gold or crimson stitching, and OEM contour fitting crafted to your exact car model.',
    image: '/images/porsche-red-stitch.jpg',
    route: '/seat-covers?category=custom-seat-covers',
  },
  {
    id: 'cat-universal',
    slug: 'universal-seat-covers',
    name: 'Universal Seat Covers',
    tagline: 'Ready-Fit Sets for Daily Drives',
    description:
      'Versatile 5-seater sets with adjustable straps and airbag-friendly seams for hatchbacks, sedans, and crossovers.',
    image: '/images/white-leather-bmw.jpg',
    route: '/seat-covers?category=universal-seat-covers',
  },
  {
    id: 'cat-poshish',
    slug: 'car-poshish',
    name: 'Car Poshish',
    tagline: 'Complete Cabin Restoration & Trim',
    description:
      'Full interior poshish: door cards, steering wraps, center console armrests, roof lining, and custom stitched mats.',
    image: '/images/leather-brown-1.jpg',
    route: '/car-poshish',
  },
  {
    id: 'cat-genuine',
    slug: 'genuine-car-seats',
    name: 'Genuine Car Seats',
    tagline: 'OEM & Executive Seat Assemblies',
    description:
      'Clean, inspected genuine car seats and executive replacements sourced and fitted by our Multan studio technicians.',
    image: '/images/brown-leather-2.jpg',
    route: '/shop?category=genuine-car-seats',
  },
];
