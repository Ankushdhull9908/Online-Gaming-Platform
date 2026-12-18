import GameHistory from "../models/GameHistory.js";
import User from "../models/User.js";


export const addGameHistory = async (req, res) => {
  try {
    const userId = req.user?._id || req.body.user;
    const playerUsername = req.user?.username || req.body.username;

    const {
      gameType,
      result,
      pointsEarned = 0,
      exp = 0,
      coinsEarned = 0,
      duration = 0,
      opponentName = "",
    } = req.body;

    if (!userId || !gameType || !result) {
      return res.status(400).json({
        success: false,
        message: "user, gameType, and result are required",
      });
    }

    const history = await GameHistory.create({
      user: userId,
      username: playerUsername || "Player",
      gameType,
      result,
      pointsEarned: Number(pointsEarned) || 0,
      exp: Number(exp) || 0,
      duration: Number(duration) || 0,
      opponentName,
    });

    const expDelta = Number(exp) || 0;
    const coinsDelta = Number(coinsEarned) || 0;

    let updatedUser = null;
    if (expDelta !== 0 || coinsDelta !== 0) {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        {
          $inc: {
            exp: expDelta,
            coins: coinsDelta,
          },
        },
        { new: true }
      ).select("username exp coins");
    }

    res.status(201).json({
      success: true,
      data: history,
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get game history for dashboard
export const getGameHistory = async (req, res) => {
  try {
    const userId = req.params.userId || req.user?._id;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const history = await GameHistory.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};