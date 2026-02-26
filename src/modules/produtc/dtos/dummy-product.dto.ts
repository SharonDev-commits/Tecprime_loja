/* export interface DummyProduct {
    id: number;
    title: string;
    description: string;
    price: number;
    stock: number;
    thumbnail: string;
} 

Interface é o metodo mais tradicional, porém preferi usar o zod para evitar erros e fazer uma blindagem dos nossos tipos.
*/  

import { z } from "zod";

export const DummyProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  stock: z.number(),
  thumbnail: z.string(),
});

export const DummyProductsResponseSchema = z.object({
  products: z.array(DummyProductSchema),
});