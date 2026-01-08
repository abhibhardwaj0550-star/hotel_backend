import Wishlist from "../models/Wishlist.js";

// ➕ Add Wishlist
export const addWishlist = async (req, res) => {
  try {
    const { personId, name, itemId, wishlistItem } = req.body;

    // Validation
    if (!personId || !name || !itemId || !wishlistItem) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const wishlist = await Wishlist.create({
      personId,
      name,
      itemId,
      wishlistItem,
    });

    res.status(201).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete Wishlist
export const deleteWishlist = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Wishlist.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Wishlist not found",
      });
    }

    res.json({ message: "Wishlist deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 Get Wishlist by Person ID
export const getWishlistByPersonId = async (req, res) => {
  try {
    const { personId } = req.params;

    const wishlists = await Wishlist.find({ personId })
      .populate("itemId"); // HotelDetail populated

    res.json(wishlists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
