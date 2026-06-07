import { Car } from './types';
import { INITIAL_CARS } from './data';

const STORAGE_KEY = 'apex_cars';

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function generateId(make: string, model: string, year: number): string {
  return `${slugify(make)}-${slugify(model)}-${year}`;
}

export function getCars(): Car[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      console.error('Failed to parse stored cars');
    }
  }
  saveCars(INITIAL_CARS);
  return [...INITIAL_CARS];
}

export function saveCars(cars: Car[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
}
