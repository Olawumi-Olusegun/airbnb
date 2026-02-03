import { createHotelDTO } from "../dto/hotel.dto";
import { 
    createHotel,
    getAllHotels, 
    getHotelById, 
    softDeleteHotelById, 
    updateHotelById
} from "../repositories/hotel.repository";


export async function createHotelService(hotelData: createHotelDTO) {
    const hotel = await createHotel(hotelData);
    return hotel;
}

export async function getHotelByIdService(hotelId: number) {
    const hotel = await getHotelById(hotelId);
    return hotel;
}

export async function getAllHotelsService() {
    const hotels = await getAllHotels();
    return hotels;
}

export async function updateHotelService(hotelData: createHotelDTO, hotelId: number) {
    const hotel = await updateHotelById(hotelData, hotelId);
    return hotel;
}

export async function deleteHotelService(hotelId: number) {
    await softDeleteHotelById(hotelId);
    return;
}