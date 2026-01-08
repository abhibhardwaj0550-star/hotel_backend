import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    personId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // change if your user model name is different
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HotelDetail", 
      required: true,
    },

    wishlistItem: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Wishlist", wishlistSchema);
