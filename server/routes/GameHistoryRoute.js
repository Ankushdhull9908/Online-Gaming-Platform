import express from "express";
import {
  addGameHistory, getGameHistory,} from "../controllers/GameHistoryController.js";

const router = express.Router();

router.post("/gamedata", addGameHistory);
router.get("/gamedata/:userId", getGameHistory);

export default router;