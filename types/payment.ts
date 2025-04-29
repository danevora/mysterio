export interface CreditPackage {
  id: string;
  credits: number;
  price: number; // in cents
  name: string;
}

export const CREDIT_PACKAGES: CreditPackage[] = [
  { id: 'basic', credits: 1, price: 100, name: '1 Credit' },
  { id: 'standard', credits: 5, price: 400, name: '5 Credits' },
  { id: 'pro', credits: 10, price: 700, name: '10 Credits' }
];

export const CREDITS_PER_GAME = 1;
