import express from "express";
import {
  addWishlist,
  deleteWishlist,
  getWishlistByPersonId,
} from "../controllers/Wishlist.js";

const router = express.Router();

router.post("/wishlist", addWishlist);
router.delete("/wishlist/:id", deleteWishlist);
router.get("/wishlist/person/:personId", getWishlistByPersonId);

export default router;
