import { logger } from "../config/logger";
import Hotel from "../db/models/hotel";
import { createHotelDTO } from "../dto/hotel.dto";
import { NotFoundError } from "../utils/errors/app.error";

export async function createHotel(hotelData: createHotelDTO) {
    const hotel = await Hotel.create(hotelData);
    logger.info(`Hotel created with ID: ${hotel.id}`);
    return hotel;
}

export async function getHotels() {
    const hotels = await Hotel.findAll({ where: { deletedAt: null } });
    return hotels;
};

export async function getHotelById(hotelId: number) {
    const hotel = await Hotel.findByPk(hotelId);
    if (!hotel) {
        logger.error(`Hotel with ID ${hotelId} not found`);
        throw new NotFoundError("Hotel not found");
    }
    logger.info(`Hotel with ID ${hotelId} retrieved`);
    return hotel;
}

export async function getAllHotels() {
    const hotels = await Hotel.findAll();
    return hotels;
}

export async function updateHotelById(hotelData: createHotelDTO, hotelId: number) {
  const hotel = await Hotel.findByPk(hotelId);

  if (!hotel) {
    throw new NotFoundError('Hotel not found');
  }

  await hotel.update(hotelData);
  return hotel;
}

export async function deleteHotelById(hotelId: number) {
    const hotel = await Hotel.findByPk(hotelId);
    if (!hotel) {
        logger.error(`Hotel with ID ${hotelId} not found for deletion`);
        throw new NotFoundError("Hotel not found");
    }
    await hotel.destroy();
    logger.info(`Hotel with ID ${hotelId} deleted`);
    return;
}

export async function softDeleteHotelById(hotelId: number) {
    const hotel = await Hotel.findByPk(hotelId);
    if (!hotel) {
        logger.error(`Hotel with ID ${hotelId} not found for soft deletion`);
        throw new NotFoundError("Hotel not found");
    }
    hotel.deletedAt = new Date();
    await hotel.save();
    logger.info(`Hotel with ID ${hotelId} soft deleted`);
    return;
}