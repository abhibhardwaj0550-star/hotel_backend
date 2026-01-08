import express from 'express';
import { protect, adminOnly } from "../middleware/authmiddleware.js";
import {createHotelDetail, getHotelById}  from '../controllers/hotelDetail.js';
import {getHotelDetail}  from '../controllers/hotelDetail.js';


const router = express.Router();

router.post('/create', protect, adminOnly, createHotelDetail);
router.get('/get', getHotelDetail);
router.get("/:id", getHotelById);   

export default router;
