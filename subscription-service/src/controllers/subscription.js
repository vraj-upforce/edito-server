import Subscription from "../models/subscription.js";

const getUserSubscription = async (req, res, next) => {
  try {
    const { userId } = req.user;
    console.log('dkfjsklj')
    let subscription = await Subscription.findOne({ userId: userId });
    console.log('subscription',subscription)
    if (!subscription) {
      subscription = await Subscription.create({ userId: userId });

       return res
      .status(200)
      .json({
        success: true,
        data: {
          isPremium: subscription.isPremium,
          premiumSince: subscription.premiumSince,
        },
        message: "Subscription fetched successfully",
      });

    }
    return res
      .status(200)
      .json({
        success: true,
        data: {
          isPremium: subscription.isPremium,
          premiumSince: subscription.premiumSince,
        },
        message: "Subscription fetched successfully",
      });
  } catch (error) {
    console.log("error creating media", error);
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "error creating media",
      });
  }
};

export {getUserSubscription}