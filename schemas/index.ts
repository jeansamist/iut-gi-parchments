import z from "zod";

export const searchSchema = z.object({
  full_name: z.string().min(1, "Le nom complet est requis"),
  phone: z
    .string()
    .min(1, "Le numéro de téléphone est requis")
    .regex(
      /^\d+$/,
      "Le numéro de téléphone doit contenir uniquement des chiffres"
    )
    .regex(
      /^(\+237)?[2365798]\d{8}$/,
      "Le numéro de téléphone doit être un numéro camerounais valide (ex: 654174367)"
    ),
});

export type SearchFormData = z.infer<typeof searchSchema>;

export const searchSchemaParams = z.object({
  full_name: z.string().min(1, "Le nom complet est requis"),
});
