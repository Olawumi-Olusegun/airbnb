import express from 'express';
import {
    createHotelHandler,
    deleteHotelHandler,
    getAllHotelsHandler,
    getHotelByIdHandler,
    updateHotelHandler
} from '../../controllers/hotel.controller';
import { validateData } from '../../validators';
import { HotelParamsSchema, hotelSchema } from '../../validators/hotel.validator';

const hotelRoutes = express.Router();

hotelRoutes.get('/',  getAllHotelsHandler);
hotelRoutes.post('/', validateData({ body: hotelSchema}), createHotelHandler);
hotelRoutes.get("/:hotelId", validateData({ params: HotelParamsSchema }),getHotelByIdHandler);
hotelRoutes.put("/:hotelId", validateData({ params: HotelParamsSchema, body: hotelSchema }),updateHotelHandler);
hotelRoutes.delete("/:hotelId", validateData({ params: HotelParamsSchema }),deleteHotelHandler);

export default hotelRoutes;