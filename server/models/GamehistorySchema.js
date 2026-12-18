import mongoose from "mongoose";

const gameHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    username: {
      type: String,
      required: true,
    },
    gameType: {
      type: String,
      enum: ["snake_and_ladder", "ludo"],
      required: true,
    },
    result: {
      type: String,
      enum: ["win", "loss", "disconnected"],
      required: true,
    },
    pointsEarned: {
      type: Number,
      default: 0,
    },
    exp: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 0, 
    },
    opponentName: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

gameHistorySchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("GameHistory", gameHistorySchema);