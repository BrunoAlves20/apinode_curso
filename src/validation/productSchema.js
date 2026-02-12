import { z } from 'zod';

export const productCreateSchema = z.object({
    name: z.string().min(3,"o  nome deve ter pelo menos 3 caracteres").max(80, "o nome deve ter no máximo 80 caracteres"),
    price_cents: z.number().int("o preço deve ser um número inteiro").min(100, "o preço deve ser no mínimo 100").max(1_000_000, "o preço deve ser no máximo 1.000.000"),
    published: z.boolean().default(false),
});