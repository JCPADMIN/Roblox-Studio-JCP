import { create } from 'zustand';

export interface DealershipCar {
  id: string;
  name: string;
  modelPath: string;
  price: number;
  type: 'sports' | 'sedan' | 'suv';
  color: string;
  description: string;
}

interface DealershipState {
  balance: number;
  ownedCars: string[];
  selectedCar: string | null;
  inventory: DealershipCar[];
  setBalance: (balance: number) => void;
  buyCar: (carId: string) => void;
  addBalance: (amount: number) => void;
  selectCar: (carId: string) => void;
}

const DEALERSHIP_INVENTORY: DealershipCar[] = [
  {
    id: 'sports-01',
    name: 'Thunder Racer',
    modelPath: '/models/sports_car.glb',
    price: 50000,
    type: 'sports',
    color: '#FF2D00',
    description: 'Ultra-fast sports car with carbon fiber accents',
  },
  {
    id: 'sedan-01',
    name: 'Elegance Pro',
    modelPath: '/models/luxury_sedan.glb',
    price: 35000,
    type: 'sedan',
    color: '#C0C0C0',
    description: 'Sophisticated luxury sedan for professionals',
  },
  {
    id: 'suv-01',
    name: 'Mountain King',
    modelPath: '/models/suv.glb',
    price: 42000,
    type: 'suv',
    color: '#1A1A1A',
    description: 'Rugged premium SUV for adventurers',
  },
];

export const useCarDealership = create<DealershipState>((set) => ({
  balance: 100000,
  ownedCars: [],
  selectedCar: null,
  inventory: DEALERSHIP_INVENTORY,
  setBalance: (balance) => set({ balance: Math.max(0, balance) }),
  addBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
  buyCar: (carId) => set((state) => {
    const car = state.inventory.find((c) => c.id === carId);
    if (!car || state.balance < car.price) return state;
    return {
      balance: state.balance - car.price,
      ownedCars: [...state.ownedCars, carId],
      selectedCar: carId,
    };
  }),
  selectCar: (carId) => set({ selectedCar: carId }),
}));
