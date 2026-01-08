import mongoose from "mongoose";

const hotelDetailSchema = new mongoose.Schema(
  {
    previewImage: {
      type: String,
      required: true,
    },

    images: [
      {
        type: [],
      },
    ],

    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4,
    },

    package: {
      type: String, 
      required: true,
    },

    rate: {
      type: Number,
      required: true,
    },

    tags: [
      {
        type: String,
      },
    ],

    description: {
      type: String,
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  { timestamps: true }
);

export default mongoose.model("HotelDetail", hotelDetailSchema);
