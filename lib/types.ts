export type Phone = {
  id: number;
  slug: string;
  brand: string;
  name: string;
  imageUrl: string;
  pricePKR: number;
  oldPrice: number | null;
  ramOptions: number[];
  storageOptions: number[];
  display: string;
  battery: string;
  camera: string;
  processor: string;
  rating: number;
  releaseDate: string;
  isLatest: boolean;
  isFamous: boolean;
  colors: string[];
  os: string;
};

export type Filters = {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  ram?: number;
  storage?: number;
  sort?: "latest" | "priceAsc" | "priceDesc" | "popular";
  q?: string;
};