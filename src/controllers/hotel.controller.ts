import { NextFunction, Request, Response } from "express";
import {
    createHotelService,
    deleteHotelService,
    getAllHotelsService,
    getHotelByIdService,
    updateHotelService
} from "../services/hotel.service";
import { createHotelDTO } from "../dto/hotel.dto";
import { StatusCodes } from "http-status-codes";

export async function createHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await createHotelService(req.body as createHotelDTO);
    return res.status(StatusCodes.CREATED).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    });
}

export async function getHotelByIdHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getHotelByIdService(Number(req.params.hotelId));  
    return res.status(StatusCodes.OK).json({
        message: "Hotel retrieved successfully",
        data: hotelResponse,
        success: true,
    });
}

export async function getAllHotelsHandler(req: Request, res: Response, next: NextFunction) {
    const hotelsResponse = await getAllHotelsService();
    return res.status(StatusCodes.OK).json({
        message: "Hotels retrieved successfully",
        data: hotelsResponse,
        success: true,
    });
}

export async function updateHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelId = Number(req.params.hotelId);
    const hotelData = req.body as createHotelDTO;

    const updatedHotel = await updateHotelService(hotelData, hotelId);

    return res.status(StatusCodes.OK).json({
        message: "Hotel updated successfully",
        data: updatedHotel,
        success: true,
    });
}

export async function deleteHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelId = Number(req.params.hotelId);

    await deleteHotelService(hotelId);

    return res.status(StatusCodes.OK).json({
        message: "Hotel deleted successfully",
        success: true,
    });
}