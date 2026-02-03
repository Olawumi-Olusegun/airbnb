import z from "zod";

export const hotelSchema = z.object({
  name: z.string().min(1, { message: "Name must be at least 1 character long" }).nonempty().transform(val => val.trim()),
    address: z.string().min(1, { message: "Address must be at least 1 character long" }).nonempty().transform(val => val.trim()),
    location: z.string().min(1, { message: "Location must be at least 1 character long" }).nonempty().transform(val => val.trim()),
    rating: z.number().min(0).max(5).optional(),
    rating_count: z.number().min(0).optional(),
});


export const HotelParamsSchema = z.object({
    hotelId: z.string().refine((val) => !isNaN(Number(val)), {
        message: "hotelId must be a valid number",
    }).transform((val) => Number(val)),
});