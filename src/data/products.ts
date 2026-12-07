import type { Product } from '../types';

/**
 * Seat-cover prices are fixed in PKR; custom poshish and cabin-service prices remain estimates.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    slug: 'hiace-high-roof-red-black-seat-poshish',
    name: 'Hiace High Roof Red & Black Seat Poshish',
    sku: 'AHAS-HR-101',
    category: 'high-roof-seat-covers',
    categoryLabel: 'Hiace High Roof Seat Covers',
    pricePKR: 59000,
    isSamplePrice: false,
    badge: 'Popular Design',
    shortDescription:
      'Bold red side panels with black seat centers and clean horizontal stitching.',
    description:
      'A striking red-and-black passenger seat design photographed in a local upholstery workshop. Use it as a style reference for your Hiace High Roof seat poshish; final fitment is measured against your van’s actual seats.',
    images: [
      '/images/high-roof-seat-poshish-red-black.jpeg',
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
    ],
    materials: ['Automotive leather-look', 'Smooth upholstery leatherette', 'Contrast upholstery thread'],
    compatibleCars: [
      'Toyota Hiace High Roof — confirm model year',
      'Toyota Hiace Commuter High Roof — confirm seat layout',
    ],
    colors: ['Black / Red', 'Black / Red Stitch', 'Custom color combination'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Pattern checked against your Hiace seat layout',
      'Quilted panels with reinforced seam stitching',
      'Final material and fit confirmed at the Multan studio',
    ],
  },
  {
    id: 'prod-02',
    slug: 'hiace-high-roof-grey-diamond-seat-covers',
    name: 'Grey Diamond-Quilted High Roof Seat Covers',
    sku: 'AHAS-HR-104',
    category: 'high-roof-seat-covers',
    categoryLabel: 'Hiace High Roof Seat Covers',
    pricePKR: 60000,
    isSamplePrice: false,
    badge: 'Two-Tone',
    shortDescription:
      'Grey upholstery with diamond-quilted center panels and smooth side bolsters.',
    description:
      'A clean grey seat design with quilted center inserts, shown on a passenger seat pair. Bring your Hiace High Roof model and seat layout so the cover pattern can be checked for fit.',
    images: [
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
    ],
    materials: ['Grey leather-look upholstery', 'Diamond-quilted upholstery insert', 'Contrast upholstery thread'],
    compatibleCars: [
      'Toyota Hiace High Roof — confirm model year',
      'Toyota Hiace Commuter High Roof — confirm seat layout',
    ],
    colors: ['Grey / Grey Stitch', 'Grey / Black Stitch', 'Custom stitch color'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Custom two-tone panel placement',
      'Matching piping and headrest finish available',
      'Color swatches confirmed before work begins',
    ],
  },
  {
    id: 'prod-03',
    slug: 'hiace-high-roof-grey-quilted-seat-poshish',
    name: 'Grey Quilted Hiace High Roof Seat Poshish',
    sku: 'AHAS-HR-108',
    category: 'high-roof-seat-covers',
    categoryLabel: 'Hiace High Roof Seat Covers',
    pricePKR: 59000,
    isSamplePrice: false,
    badge: 'Everyday Comfort',
    shortDescription:
      'A single-seat view of grey upholstery, quilted insert panels, and carefully finished bolsters.',
    description:
      'A closer look at the grey quilted seat finish. This style can be adapted for Hiace High Roof passenger seats after the seat shape and row layout are checked.',
    images: [
      '/images/high-roof-seat-poshish-grey-single.jpeg',
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
    ],
    materials: ['Grey leather-look upholstery', 'Diamond-quilted upholstery insert', 'Upholstery foam'],
    compatibleCars: [
      'Toyota Hiace High Roof — confirm model year',
      'Toyota Hiace Commuter High Roof — confirm seat layout',
    ],
    colors: ['Grey / Black Stitch', 'Grey / Grey Stitch', 'Custom stitch color'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Cut to the measured seat shape',
      'Reinforced seams for passenger use',
      'Material swatches available to view in Multan',
    ],
  },
  {
    id: 'prod-04',
    slug: 'custom-hiace-high-roof-seat-poshish',
    name: 'Custom Hiace High Roof Seat Poshish',
    sku: 'AHAS-CP-201',
    category: 'custom-seat-poshish',
    categoryLabel: 'Custom Seat Poshish',
    pricePKR: 98000,
    isSamplePrice: true,
    badge: 'Made to Measure',
    shortDescription:
      'A made-to-measure seat upholstery refresh planned around your van’s rows and passenger use.',
    description:
      'Refresh your Hiace High Roof seats with a custom upholstery design. Discuss the existing seat condition, preferred foam feel, panel pattern, and materials with the studio; the final scope is confirmed after the van and seating layout are checked.',
    images: [
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
    ],
    materials: ['Leather-look upholstery', 'Breathable fabric', 'Foam and upholstery materials'],
    compatibleCars: [
      'Toyota Hiace High Roof — seat condition inspected first',
      'Passenger van seating — layout measured before quotation',
    ],
    colors: ['Black / Gold Stitch', 'Tan / Black', 'Choose from studio swatches'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Seat-by-seat measurement before cutting',
      'Stitching and panel design selected with you',
      'Scope and sample estimate confirmed after inspection',
    ],
  },
  {
    id: 'prod-05',
    slug: 'executive-passenger-van-seat-design',
    name: 'Executive Passenger Van Seating Design',
    sku: 'AHAS-CP-205',
    category: 'custom-seat-poshish',
    categoryLabel: 'Custom Seat Poshish',
    pricePKR: 112000,
    isSamplePrice: true,
    badge: 'Custom Stitching',
    shortDescription:
      'Refined seat panels, supportive foam options, and contrasting stitch details for a premium cabin.',
    description:
      'Plan a more refined Hiace passenger cabin with coordinated seat faces, side bolsters, and headrests. Choose a restrained diamond pattern, horizontal channels, or clean plain panels with matching contrast thread.',
    images: [
      '/images/high-roof-seat-poshish-red-black.jpeg',
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
    ],
    materials: ['Perforated leather-look', 'Smooth leather-look', 'Upholstery foam options'],
    compatibleCars: [
      'Toyota Hiace High Roof — confirm model year',
      'Toyota Hiace Commuter High Roof — confirm row count',
    ],
    colors: ['Black / Tan', 'Black / Gold Stitch', 'Espresso / Cream'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Pattern and stitching selected to order',
      'Matched headrest and armrest finishing',
      'Final layout checked against the actual vehicle',
    ],
  },
  {
    id: 'prod-06',
    slug: 'full-high-roof-van-upholstery-package',
    name: 'Full High Roof Passenger Van Upholstery',
    sku: 'AHAS-VU-301',
    category: 'luxury-van-upholstery',
    categoryLabel: 'Passenger Van Upholstery',
    pricePKR: 165000,
    isSamplePrice: true,
    badge: 'Full Cabin',
    shortDescription:
      'A coordinated refresh for passenger seats, armrests, and selected interior touchpoints.',
    description:
      'Bring the passenger cabin together with coordinated seat upholstery and selected matching trim. Because High Roof vans differ in row count and existing fit-out, the final package is quoted after reviewing your vehicle and requested work.',
    images: [
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
    ],
    materials: ['Leather-look upholstery', 'Breathable woven fabric', 'Matching trim material'],
    compatibleCars: [
      'Toyota Hiace High Roof — full cabin assessed before quotation',
      'Passenger van — cabin layout confirmed in person',
    ],
    colors: ['Black / Gold', 'Tan / Charcoal', 'Custom cabin color match'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Discuss seats and matching trim as one design',
      'Work scope depends on the van’s current condition',
      'Booking and final quote confirmed directly',
    ],
  },
  {
    id: 'prod-07',
    slug: 'hiace-high-roof-roof-lining-and-panel-poshish',
    name: 'High Roof Ceiling & Side Panel Poshish',
    sku: 'AHAS-IT-401',
    category: 'high-roof-interior-trim',
    categoryLabel: 'High Roof Interior Decoration',
    pricePKR: 85000,
    isSamplePrice: true,
    badge: 'Cabin Finish',
    shortDescription:
      'Coordinate roof lining, side panels, and seat upholstery for a finished passenger cabin.',
    description:
      'Complete the look of your High Roof passenger van with coordinated ceiling lining and selected side-panel finishing. Material and installation details are agreed after checking the existing cabin trim and vehicle layout.',
    images: [
      '/images/high-roof-seat-poshish-grey-single.jpeg',
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
    ],
    materials: ['Automotive roof-lining fabric', 'Matching leather-look trim', 'Upholstery adhesive'],
    compatibleCars: [
      'Toyota Hiace High Roof — ceiling and panel condition checked first',
      'Passenger van — interior trim measured on site',
    ],
    colors: ['Black', 'Light Grey', 'Match to seat upholstery'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Coordinate ceiling and seat finish',
      'Existing fixtures and trim assessed before fitting',
      'Final material choice confirmed in the studio',
    ],
  },
  {
    id: 'prod-08',
    slug: 'hiace-van-door-armrest-and-curtain-trim',
    name: 'Hiace Door, Armrest & Cabin Trim Matching',
    sku: 'AHAS-IT-408',
    category: 'high-roof-interior-trim',
    categoryLabel: 'High Roof Interior Decoration',
    pricePKR: 48000,
    isSamplePrice: true,
    shortDescription:
      'Matching finishes for door panels, armrests, and selected cabin details.',
    description:
      'Add a coordinated finish to the parts passengers see and touch. Door inserts, armrests, and selected trim can be matched to your seat poshish in a practical material and stitch color of your choice.',
    images: [
      '/images/high-roof-seat-poshish-grey-pair.jpeg',
      '/images/high-roof-seat-poshish-grey-single.jpeg',
      '/images/high-roof-seat-poshish-red-black.jpeg',
    ],
    materials: ['Leather-look panel material', 'Automotive fabric', 'Contrast upholstery thread'],
    compatibleCars: [
      'Toyota Hiace High Roof — trim configuration varies by model',
      'Passenger van cabin — panels inspected before quotation',
    ],
    colors: ['Black', 'Tan / Black', 'Match to seat design'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Color matched to selected seat upholstery',
      'Panel layout checked before work begins',
      'Ask the studio about matching seat poshish',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((product) => product.category === categorySlug);
}
