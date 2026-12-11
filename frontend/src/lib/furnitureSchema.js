import { z } from "zod";

const furnitureSchema = z.object({

    name: z.string()
        .min(3, "Furniture name must be at least 3 characters")
        .max(50, "Furniture name is too long")
        .trim(),

    category: z.string()
        .min(2, "Please enter a category")
        .trim(),

    condition: z.enum(
        ["Excellent", "Good", "Fair"],
        { message: "Please select furniture condition" }
    ),

    material: z.string()
        .min(2, "Please enter material")
        .trim(),

    description: z.string()
        .min(5, "Please enter a description")
        .trim(),

    price: z.coerce.number()
        .positive("Price must be greater than 0"),

    dimensions: z.string()
        .min(3, "Please enter furniture dimensions")
        .trim()

});

export default furnitureSchema;
