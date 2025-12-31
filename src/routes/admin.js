import express from "express";

import { getUsers } from "../controller/UserController.js";
import { deleteUser } from "../controller/UserController.js";

import { protect, adminOnly } from "../middleware/authmiddleware.js";


const router = express.Router();

router.get("/users", protect, adminOnly, getUsers);
router.delete("/user/:id", protect, adminOnly, deleteUser);

export default router;
