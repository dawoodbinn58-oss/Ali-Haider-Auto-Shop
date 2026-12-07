import type { Product } from '../types';

/**
 * Centralized Product Catalog for Ali Haider Auto Studio.
 *
 * HOW TO EDIT PRODUCTS:
 * - Add, edit, or remove items in the `PRODUCTS` array below.
 * - All prices shown are SAMPLE prices (`isSamplePrice: true`) in PKR;
 *   update `pricePKR`, `originalPricePKR`, and set `isSamplePrice: false` once live pricing is finalized.
 * - Image paths point to local verified assets inside `/public/images/`.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    slug: 'executive-black-perforated-leather-seat-cover',
    name: 'Executive Black Perforated Leather Seat Cover Set',
    sku: 'AHAS-LSC-101',
    category: 'leather-seat-covers',
    categoryLabel: 'Leather Seat Covers',
    pricePKR: 28500,
    originalPricePKR: 34000,
    isSamplePrice: true,
    badge: 'Best Seller',
    shortDescription:
      'Breathable perforated black automotive leather with triple-stitched seams and high-density foam backing.',
    description:
      'Designed specifically for long drives in Multan and across Pakistan, our Executive Black Perforated Leather Seat Cover Set combines classic OEM elegance with heat-dissipating micro-perforated center panels. Features reinforced side bolsters, rear pocket storage, and precision headrest wraps.',
    images: [
      '/images/leather-black-cabin.jpg',
      '/images/mercedes-black-seats.jpg',
      '/images/bmw-luxury-seats.jpg',
    ],
    materials: ['Perforated PU Leather', 'Nappa-Finish Microfiber', 'High-Density 12mm Foam'],
    compatibleCars: [
      'Toyota Corolla (2014–2026)',
      'Honda Civic (2016–2026)',
      'Toyota Yaris',
      'Honda City',
      'Changan Alsvin',
    ],
    colors: ['Jet Black', 'Black / Gold Stitch', 'Black / Silver Stitch'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Airbag-compatible side seam stitching',
      'Heat-resistant perforated center insert',
      'Includes front, rear bench, and 5 headrest covers',
    ],
  },
  {
    id: 'prod-02',
    slug: 'cognac-tan-luxury-nappa-seat-covers',
    name: 'Cognac Tan Luxury Nappa Leather Seat Covers',
    sku: 'AHAS-LSC-104',
    category: 'leather-seat-covers',
    categoryLabel: 'Leather Seat Covers',
    pricePKR: 35500,
    originalPricePKR: 42000,
    isSamplePrice: true,
    badge: '15% Off',
    shortDescription:
      'Rich cognac tan Nappa-grade upholstery finish with contoured thigh support and soft-touch grain.',
    description:
      'Transform your sedan or SUV cabin into an executive lounge with our Cognac Tan Luxury Nappa Leather Seat Covers. Tailored with clean European-inspired panel lines, stain-resistant coating, and plush laminated sponge cushioning.',
    images: [
      '/images/leather-brown-1.jpg',
      '/images/tan-sport-dash.jpg',
      '/images/leather-black-cabin.jpg',
    ],
    materials: ['Luxury Nappa Leatherette', 'Breathable Perforated Insert', 'Anti-Slip Suede Backing'],
    compatibleCars: [
      'Honda Civic RS / Oriel',
      'Toyota Corolla Grande',
      'Kia Sportage',
      'Hyundai Tucson',
      'MG HS',
    ],
    colors: ['Cognac Tan', 'Saddle Brown', 'Tan / Charcoal Two-Tone'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'UV & fade-resistant automotive topcoat',
      'Custom armrest cover included',
      'Professional studio fitting available in Multan',
    ],
  },
  {
    id: 'prod-03',
    slug: 'ivory-diamond-quilted-custom-seat-covers',
    name: 'Ivory Diamond-Quilted Bespoke Seat Covers',
    sku: 'AHAS-CSC-201',
    category: 'custom-seat-covers',
    categoryLabel: 'Custom Seat Covers',
    pricePKR: 38000,
    originalPricePKR: 45000,
    isSamplePrice: true,
    badge: 'Studio Custom',
    shortDescription:
      'Cream ivory diamond-stitched pattern with perforated side panels and custom center armrest wrap.',
    description:
      'Crafted to order at Ali Haider Auto Studio, this Ivory Diamond-Quilted set gives your interior a bright, flagship luxury presence. Built with heavy-duty bonded thread and precision pattern cutouts for cupholders and rear split seats.',
    images: [
      '/images/white-leather-bmw.jpg',
      '/images/modern-interior-2.jpg',
      '/images/leather-black-cabin.jpg',
    ],
    materials: ['Diamond-Quilted Microfiber Leather', 'Perforated Nappa Sides', '15mm Memory Foam Layer'],
    compatibleCars: [
      'Toyota Corolla Altis / Grande',
      'Toyota Fortuner',
      'Honda Civic',
      'Hyundai Sonata / Elantra',
      'Kia Sorento',
    ],
    colors: ['Ivory Cream', 'Pearl White / Black Piping', 'Beige / Gold Stitch'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Made-to-measure pattern for 60/40 rear split',
      'Easy wipe-clean protective finish',
      'Matching door insert poshish option available',
    ],
  },
  {
    id: 'prod-04',
    slug: 'crimson-gt-custom-diamond-poshish-edition',
    name: 'Crimson GT Custom Diamond Stitch Interior Set',
    sku: 'AHAS-CSC-205',
    category: 'custom-seat-covers',
    categoryLabel: 'Custom Seat Covers',
    pricePKR: 42500,
    originalPricePKR: 49500,
    isSamplePrice: true,
    badge: 'Custom Order',
    shortDescription:
      'Sport-luxury black leather with precision diamond quilting, contrast piping, and full cabin trim option.',
    description:
      'Inspired by grand-touring cockpits, the Crimson GT Custom edition pairs deep matte black bolsters with precision diamond-quilted seat centers and bold contrast piping. Ideal for drivers seeking an aggressive, show-ready interior.',
    images: [
      '/images/porsche-red-stitch.jpg',
      '/images/sport-red-black-2.jpg',
      '/images/mercedes-cockpit.jpg',
    ],
    materials: ['Matte Carbon-Grain PU', 'Diamond-Quilted Leatherette', 'Heavy Nylon Contrast Thread'],
    compatibleCars: [
      'Honda Civic Turbo / RS',
      'Toyota Yaris',
      'Suzuki Swift (New Shape)',
      'Honda BR-V',
      'Custom Sedan & Coupe Models',
    ],
    colors: ['Black / Crimson Stitch', 'Black / Gold Stitch', 'Crimson / Carbon'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Custom piping color selectable on order',
      'Optional matching diamond floor mats',
      'Tight OEM-tuck installation without wrinkling',
    ],
  },
  {
    id: 'prod-05',
    slug: 'alcantara-mesh-cool-breeze-fabric-cover',
    name: 'Alcantara & 3D Air-Mesh Fabric Seat Cover',
    sku: 'AHAS-FSC-301',
    category: 'fabric-seat-covers',
    categoryLabel: 'Fabric Seat Covers',
    pricePKR: 18500,
    originalPricePKR: 22500,
    isSamplePrice: true,
    badge: 'Summer Ready',
    shortDescription:
      'Cool, non-sweat Alcantara center suede paired with breathable charcoal automotive fabric.',
    description:
      'Engineered for peak summer comfort in Southern Punjab, this fabric seat cover combines soft suede-feel Alcantara center panels with ultra-breathable automotive weave bolsters. Prevents heat buildup while protecting factory upholstery.',
    images: [
      '/images/mercedes-black-seats.jpg',
      '/images/bmw-luxury-seats.jpg',
      '/images/leather-black-cabin.jpg',
    ],
    materials: ['Alcantara Suede Center', '3D Breathable Spacer Mesh', 'Soft Cotton Backing'],
    compatibleCars: [
      'Suzuki Alto',
      'Suzuki Cultus',
      'Suzuki WagonR',
      'Toyota Passo / Vitz',
      'Honda City',
    ],
    colors: ['Charcoal Black', 'Slate Grey', 'Black / Charcoal Suede'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Cool-touch fabric stays comfortable under direct sun',
      'Machine-washable detachable headrest sleeves',
      'Zero color transfer onto clothing',
    ],
  },
  {
    id: 'prod-06',
    slug: 'complete-cabin-car-poshish-package',
    name: 'Full Cabin Car Poshish Package (Seats + Doors + Console)',
    sku: 'AHAS-CPH-401',
    category: 'car-poshish',
    categoryLabel: 'Car Poshish',
    pricePKR: 54000,
    originalPricePKR: 63000,
    isSamplePrice: true,
    badge: 'Full Package',
    shortDescription:
      'Complete interior poshish transformation: all seats, 4 door panels, armrest, steering wrap & floor mats.',
    description:
      'Our flagship Ali Haider Auto Studio full car poshish package completely renews your cabin. Includes custom-tailored seat upholstery, hand-wrapped door card inserts, stitched center armrest, matching leather steering wheel cover, and 7D stitched mats.',
    images: [
      '/images/porsche-red-stitch.jpg',
      '/images/tan-sport-dash.jpg',
      '/images/leather-brown-1.jpg',
    ],
    materials: ['Imported Automotive Leatherette', 'High-Density Acoustic Foam', '7D Mat Quilted Base'],
    compatibleCars: [
      'Toyota Corolla (All Generations)',
      'Honda Civic & City',
      'Suzuki Cultus / Swift',
      'Toyota Hilux Revo',
      'Kia Sportage / Hyundai Tucson',
    ],
    colors: ['Black / Gold Trim', 'Cognac Tan / Black', 'Ivory / Espresso', 'Black / Red'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Performed in-house at our Purani Mandi Pull studio',
      'Complete color-matched thread across cabin trim',
      '1-day turnaround with prior booking',
    ],
  },
  {
    id: 'prod-07',
    slug: 'two-tone-sport-universal-seat-cover-set',
    name: 'Two-Tone Sport Bucket Universal Seat Cover Set',
    sku: 'AHAS-USC-501',
    category: 'universal-seat-covers',
    categoryLabel: 'Universal Seat Covers',
    pricePKR: 16500,
    originalPricePKR: 19500,
    isSamplePrice: true,
    badge: 'Value Pick',
    shortDescription:
      'Universal 5-seater two-tone perforated sport seat cover set with quick-buckle installation.',
    description:
      'A sleek two-tone silver-white and black universal seat cover set designed to fit most Pakistani hatchbacks and sedans without custom waiting time. Features sculpted side wings, perforated ventilation zones, and rear bench zippers.',
    images: [
      '/images/modern-interior-2.jpg',
      '/images/white-leather-bmw.jpg',
      '/images/bmw-luxury-seats.jpg',
    ],
    materials: ['Perforated Composite Leather', 'Elasticized Spandex Side Skirt', '6mm Foam Padding'],
    compatibleCars: [
      'Universal Fit — Most Hatchbacks & Sedans',
      'Suzuki Alto / Cultus / Swift',
      'Toyota Vitz / Passo / Yaris',
      'Honda City / Civic',
      'KIA Picanto',
    ],
    colors: ['Ice Grey / Black', 'Black / Gold Accent', 'All Black'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Fast 45-minute installation',
      'Zippered rear bench adapts to split or solid seats',
      'Durable anti-scratch surface',
    ],
  },
  {
    id: 'prod-08',
    slug: 'hand-stitched-steering-console-poshish-kit',
    name: 'Hand-Stitched Leather Steering & Console Poshish Kit',
    sku: 'AHAS-CPH-408',
    category: 'car-poshish',
    categoryLabel: 'Car Poshish',
    pricePKR: 8500,
    originalPricePKR: 10500,
    isSamplePrice: true,
    badge: 'Studio Special',
    shortDescription:
      'Custom hand-sewn steering wheel leather wrap, gear boot, and center console armrest poshish.',
    description:
      'Upgrade the touchpoints you hold on every drive. Our technicians hand-stitch top-grade perforated & smooth leather directly onto your steering wheel, gear shift boot, and center console lid for a tight factory-new grip.',
    images: [
      '/images/mercedes-cockpit.jpg',
      '/images/bmw-luxury-seats.jpg',
      '/images/mercedes-interior-1.jpg',
    ],
    materials: ['Top-Grain Automotive Leather', 'Perforated Grip Zones', 'Waxed Heavy Stitch Thread'],
    compatibleCars: [
      'Toyota Corolla / Yaris / Fortuner',
      'Honda Civic / City / BR-V',
      'Suzuki Swift / Cultus / Alto',
      'Kia / Hyundai / Changan Models',
    ],
    colors: ['Matte Black / Black Thread', 'Black / Gold Thread', 'Black / Red Thread'],
    inStock: true,
    featured: true,
    craftsmanshipNotes: [
      'Zero-slip hand-laced stitching (no loose slip-on rings)',
      'Custom 12-o’clock center stripe optional',
      'Includes gear knob/boot matching wrap',
    ],
  },
  {
    id: 'prod-09',
    slug: 'genuine-executive-front-pair-car-seats',
    name: 'Genuine Executive Leather Front Seat Assembly (Pair)',
    sku: 'AHAS-GCS-601',
    category: 'genuine-car-seats',
    categoryLabel: 'Genuine Car Seats',
    pricePKR: 68000,
    isSamplePrice: true,
    badge: 'Genuine OEM',
    shortDescription:
      'Clean inspected genuine OEM black leather front seats with lumbar & rail adjustment.',
    description:
      'Looking to replace worn or uncomfortable factory seats? Ali Haider Auto Studio supplies clean, inspected genuine OEM car seat assemblies with smooth reclining tracks, plush ergonomic foam, and original upholstery.',
    images: [
      '/images/brown-leather-2.jpg',
      '/images/leather-black-cabin.jpg',
      '/images/mercedes-black-seats.jpg',
    ],
    materials: ['Genuine OEM Factory Leather', 'OEM Steel Seat Rails', 'High-Rebound Molded Foam'],
    compatibleCars: [
      'Toyota Corolla / Premio / Axio',
      'Honda Civic / Accord',
      'Toyota Hilux / Vigo / Revo (Custom Bracket)',
      'SUV & Sedan Retrofit Inquiries Welcome',
    ],
    colors: ['OEM Black Leather', 'Charcoal Fabric (On Request)'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Tracks, recliners & cushions tested before fitting',
      'Custom bracket fabrication & installation in Multan',
      'Call or WhatsApp for current incoming stock',
    ],
  },
  {
    id: 'prod-10',
    slug: 'classic-jacquard-heavy-weave-fabric-covers',
    name: 'Classic Jacquard Heavy-Weave Fabric Seat Covers',
    sku: 'AHAS-FSC-306',
    category: 'fabric-seat-covers',
    categoryLabel: 'Fabric Seat Covers',
    pricePKR: 14500,
    originalPricePKR: 17500,
    isSamplePrice: true,
    shortDescription:
      'Durable Japanese-style woven jacquard upholstery cloth for everyday family vehicles.',
    description:
      'Built for daily commuters and family cars, our Classic Jacquard Fabric Seat Covers offer crisp OEM-like texture, high abrasion resistance, and breathable comfort throughout Multan’s hottest months.',
    images: [
      '/images/bmw-luxury-seats.jpg',
      '/images/mercedes-black-seats.jpg',
    ],
    materials: ['Heavy-Weave Jacquard Cloth', '8mm Foam Backing', 'Reinforced Piping'],
    compatibleCars: [
      'Suzuki Alto / WagonR / Bolan',
      'Toyota Corolla GLi / XLi',
      'Honda City',
      'Daihatsu Mira / Move',
    ],
    colors: ['Dark Charcoal', 'Ash Grey / Black', 'Beige Weave'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Snag-resistant woven textile',
      'Easy vacuum & spot cleaning',
      'Full 5-seater set with headrest covers',
    ],
  },
  {
    id: 'prod-11',
    slug: 'dashboard-door-trim-saddle-poshish-edition',
    name: 'Dashboard & Door Panel Saddle Leather Poshish',
    sku: 'AHAS-CPH-412',
    category: 'car-poshish',
    categoryLabel: 'Car Poshish',
    pricePKR: 26000,
    originalPricePKR: 31000,
    isSamplePrice: true,
    badge: 'Interior Trim',
    shortDescription:
      'Custom saddle tan leather wrapping for dashboard fascia, door inserts, and center armrests.',
    description:
      'Give your vehicle interior a bespoke coachbuilt aesthetic. Our Dashboard & Door Panel Poshish service wraps aged or scratched plastic trim in heat-bonded automotive leather with precision double-needle French stitching.',
    images: [
      '/images/tan-sport-dash.jpg',
      '/images/leather-brown-1.jpg',
      '/images/mercedes-interior-1.jpg',
    ],
    materials: ['Heat-Resistant Soft-Touch PU', 'French Double-Stitch Seam', '3M High-Temp Adhesive'],
    compatibleCars: [
      'Toyota Corolla / Prado / Land Cruiser',
      'Honda Civic / Accord',
      'Mercedes / BMW / Audi Sedans',
      'SUVs & Off-Road Restorations',
    ],
    colors: ['Saddle Tan', 'Espresso Brown', 'Jet Black / Gold Stitch'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Protects dashboard from Multan UV sun cracking',
      'Airbag & sensor cutouts preserved accurately',
      'In-studio installation only at Ali Haider Auto Studio',
    ],
  },
  {
    id: 'prod-12',
    slug: 'sport-bolster-genuine-bucket-seat-pair',
    name: 'Sport Bolster Genuine Bucket Car Seats (Pair)',
    sku: 'AHAS-GCS-608',
    category: 'genuine-car-seats',
    categoryLabel: 'Genuine Car Seats',
    pricePKR: 79000,
    isSamplePrice: true,
    badge: 'Limited Stock',
    shortDescription:
      'Genuine imported contoured sport bucket seats with perforated cushions and aggressive side support.',
    description:
      'Ideal for enthusiast builds and cabin upgrades, these genuine sport bucket seats provide superior lateral hold, contoured headrests, and perforated center bolsters. Inspected and ready for custom rail fitting at our Multan workshop.',
    images: [
      '/images/sport-red-black-2.jpg',
      '/images/modern-interior-2.jpg',
      '/images/porsche-red-stitch.jpg',
    ],
    materials: ['Genuine Leather & Carbon Trim', 'High-Density Bolster Foam', 'Steel Frame Assembly'],
    compatibleCars: [
      'Honda Civic (EK / EG / Rebirth / X)',
      'Toyota Corolla / Sprinter',
      'Suzuki Swift Sport Builds',
      'Custom Project Cars',
    ],
    colors: ['Crimson Red / Carbon', 'Black / Silver Bolster'],
    inStock: true,
    featured: false,
    craftsmanshipNotes: [
      'Inspect in person at Purani Mandi Pull, Chowk Multan',
      'Custom base bracket fitting available',
      'Message on WhatsApp for real-time availability',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.category === categorySlug);
}
