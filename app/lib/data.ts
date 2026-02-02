export interface Property {
  id: string;
  name: string;
  imageUrl: string;
  priceTHB: number;
  area: number; // in square meters
}

export const properties: Property[] = [
  {
    id: "1",
    name: "Современная квартира в центре Бангкока",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    priceTHB: 8500000,
    area: 85,
  },
  {
    id: "2",
    name: "Вилла с видом на океан",
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop",
    priceTHB: 25000000,
    area: 250,
  },
  {
    id: "3",
    name: "Студия в элитном районе",
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    priceTHB: 3200000,
    area: 35,
  },
  {
    id: "4",
    name: "Пентхаус с террасой",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
    priceTHB: 45000000,
    area: 180,
  },
  {
    id: "5",
    name: "Таунхаус в жилом комплексе",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    priceTHB: 12000000,
    area: 120,
  },
  {
    id: "6",
    name: "Квартира с двумя спальнями",
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
    priceTHB: 6800000,
    area: 95,
  },
  {
    id: "7",
    name: "Кондоминиум рядом с метро",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    priceTHB: 5500000,
    area: 65,
  },
  {
    id: "8",
    name: "Люкс в премиальном районе",
    imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=300&fit=crop",
    priceTHB: 18000000,
    area: 150,
  },
];
