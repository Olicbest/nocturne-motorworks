export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  price: number;
  topSpeed: string;
  zeroToSixty: string;
  power: string;
  image: string;
  blurb: string;
  mood: "night" | "dusk" | "studio" | "day";
};

export const vehicles: Vehicle[] = [
  {
    id: "audi-r8",
    make: "Audi",
    model: "R8 Coupé",
    year: 2024,
    category: "V10 Performance",
    price: 178500,
    topSpeed: "205 mph",
    zeroToSixty: "3.2s",
    power: "602 hp",
    image: "/images/audi-r8.jpg",
    blurb:
      "Naturally aspirated V10, Nardo Grey over forged bronze wheels. Bought back from a single collector who never saw rain.",
    mood: "dusk",
  },
  {
    id: "nissan-gtr",
    make: "Nissan",
    model: "GT-R Premium",
    year: 2023,
    category: "Twin-Turbo AWD",
    price: 121900,
    topSpeed: "196 mph",
    zeroToSixty: "2.9s",
    power: "565 hp",
    image: "/images/nissan-gtr.jpg",
    blurb:
      "Godzilla, unbothered. Hand-built VR38DETT under the hood and a launch-control system that rewrites your inner ear.",
    mood: "dusk",
  },
  {
    id: "amg-gt",
    make: "Mercedes-AMG",
    model: "GT R",
    year: 2023,
    category: "Track-Tuned Coupé",
    price: 164500,
    topSpeed: "198 mph",
    zeroToSixty: "3.5s",
    power: "577 hp",
    image: "/images/amg-gt.jpg",
    blurb:
      "AMG's Green Hell specialist, finished in designo Cardinal Red. Nürburgring miles included, complimentary.",
    mood: "day",
  },
  {
    id: "mclaren-720s",
    make: "McLaren",
    model: "720S",
    year: 2024,
    category: "Hybrid-Carbon Supercar",
    price: 312000,
    topSpeed: "212 mph",
    zeroToSixty: "2.7s",
    power: "710 hp",
    image: "/images/mclaren-720s.jpg",
    blurb:
      "Carbon monocage, dihedral doors, a twin-turbo V8 that sounds like an argument you want to lose.",
    mood: "day",
  },
  {
    id: "bugatti-chiron",
    make: "Bugatti",
    model: "Chiron",
    year: 2022,
    category: "Quad-Turbo W16",
    price: 3200000,
    topSpeed: "261 mph",
    zeroToSixty: "2.4s",
    power: "1,479 hp",
    image: "/images/bugatti-chiron.jpg",
    blurb:
      "One of the last true W16s to leave Molsheim. Photographed here at midnight, because daylight felt insufficient.",
    mood: "night",
  },
  {
    id: "tesla-roadster",
    make: "Tesla",
    model: "Roadster",
    year: 2025,
    category: "Electric Hypercar",
    price: 250000,
    topSpeed: "250+ mph",
    zeroToSixty: "1.9s",
    power: "10,000 Nm torque",
    image: "/images/tesla-roadster-1.jpg",
    blurb:
      "Reservation-only, next-generation platform. SpaceX cold-gas thrusters remain, allegedly, an option.",
    mood: "studio",
  },
  {
    id: "mustang-shelby",
    make: "Ford",
    model: "Mustang Shelby GT",
    year: 2023,
    category: "American V8 Icon",
    price: 84900,
    topSpeed: "180 mph",
    zeroToSixty: "3.8s",
    power: "760 hp",
    image: "/images/mustang-shelby.jpg",
    blurb:
      "Supercharged 5.2L, widebody kit, and a stance that means business before the engine even turns over.",
    mood: "day",
  },
  {
    id: "bmw-4series",
    make: "BMW",
    model: "M440i Coupé",
    year: 2023,
    category: "Grand Tourer",
    price: 62400,
    topSpeed: "155 mph",
    zeroToSixty: "4.3s",
    power: "382 hp",
    image: "/images/bmw-4series.jpg",
    blurb:
      "Portimao Blue over 19-inch M sport wheels. The daily that never once feels like a compromise.",
    mood: "day",
  },
  {
    id: "g-wagon",
    make: "Mercedes-Benz",
    model: "G-Class 500",
    year: 2022,
    category: "Luxury Off-Road",
    price: 142300,
    topSpeed: "130 mph",
    zeroToSixty: "5.9s",
    power: "422 hp",
    image: "/images/g-wagon.jpg",
    blurb:
      "Three locking differentials and a silhouette that hasn't apologized for itself since 1979.",
    mood: "day",
  },
  {
    id: "nissan-juke",
    make: "Nissan",
    model: "Juke Nismo",
    year: 2024,
    category: "Compact Performance SUV",
    price: 32900,
    topSpeed: "137 mph",
    zeroToSixty: "6.8s",
    power: "197 hp",
    image: "/images/nissan-juke.jpg",
    blurb:
      "Fog-cut headlamps and a turbocharged four that wakes up quicker than you'd expect after dark.",
    mood: "night",
  },
  {
    id: "hyundai-i30",
    make: "Hyundai",
    model: "i30 N",
    year: 2023,
    category: "Hot Hatch",
    price: 34500,
    topSpeed: "155 mph",
    zeroToSixty: "5.4s",
    power: "276 hp",
    image: "/images/hyundai-i30.jpg",
    blurb:
      "Engine Red, mechanical limited-slip diff, and a rev-matching gearbox tuned by people who actually race.",
    mood: "day",
  },
];

export const stats = {
  vehicles: vehicles.length,
  avgDelivery: "72 hrs",
  countries: 14,
  founded: 2016,
};
