import mongoose from "mongoose";
import HotelDetail from "../models/hotelDetail.js";

// CREATE HOTEL
export const createHotelDetail = async (req, res) => {
  try {
    const hotel = await HotelDetail.create({
      previewImage: req.body.previewImage,
      images: req.body.images || [],
      rating: req.body.rating,
      package: req.body.package,
      rate: req.body.rate,
      tags: req.body.tags || [],
      description: req.body.description,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      data: hotel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL HOTELS
export const getHotelDetail = async (req, res) => {
  try {
    const hotels = await HotelDetail.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET HOTEL BY ID
export const getHotelById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid hotel ID",
      });
    }

    const hotel = await HotelDetail.findById(id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    res.status(200).json({
      success: true,
      data: hotel,
    });
  } catch (error) {
    console.error("GetHotelById error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
