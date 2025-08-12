import Subscription from "../models/subscription.js";
import axios from "axios";

const PAYPAL_API =
  process.env.NODE_ENV === "production"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
const CLIENT_ID = "AWJyQtu02lDArV2wdgTGRyg6Z1v1XFhQZ9XhzQ97jJsDzPuAmiZPV5zPWU779Gnkb_3G77OTySCf7LGE";
const CLIENT_SECRET = "ENW0_hX8KIN4NzR8hsp7St7RkywAITKDobh0G_uDo4J1RImfU-zMQUvBn5hpXyAqycOMbJePk9tx8dSI";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

async function getAccessToken() {
  const auth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");

  const response = await axios({
    method: "post",
    url: `${PAYPAL_API}/v1/oauth2/token`,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${auth}`,
    },
    data: "grant_type=client_credentials",
  });

  return response.data.access_token;
}

//create new paypal order here

export async function createOrder(req, res) {
  try {
    const accessToken = await getAccessToken();
    console.log('access token',accessToken);
    const response = await axios({
      method: "post",
      url: `${PAYPAL_API}/v2/checkout/orders`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      data: {
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: "500",
            },
            description: "Canva Premium Membership",
          },
        ],
        application_context: {
          return_url: `${FRONTEND_URL}/subscription/success`,
          cancel_url: `${FRONTEND_URL}/subscription/cancel`,
        },
      },
    });

    const order = response.data;

    const approvalLink = order.links.find(
      (link) => link.rel === "approve"
    ).href;

    res.status(200).json({
      success: true,
      data: {
        orderId: order.id,
        approvalLink,
      },
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "Error while creating paypal order",
    });
  }
}

export async function capturePayment(req, res) {
  try {
    const { orderId } = req.body;
    const { userId } = req.user;

    const accessToken = await getAccessToken();

    const response = await axios({
      method: "post",
      url: `${PAYPAL_API}/v2/checkout/orders/${orderId}/capture`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const captureData = response.data;
    const captureId = captureData.purchase_units[0].payments.captures[0].id;

    let subscription = await Subscription.findOne({ userId });

    if (!subscription) {
      subscription = new Subscription({ userId });
    }

    subscription.isPremium = true;
    subscription.premiumSince = new Date();
    subscription.paymentId = captureId;

    await subscription.save();

    res.status(200).json({
      success: true,
      data: {
        isPremium: true,
        paymentId: captureId,
      },
    });
  } catch (e) {
    console.log('error capturing payment',e);
    res.status(500).json({
      success: false,
      message: "Error while capturing paypal order",
    });
  }
}

export async function verifyPayment(req, res) {
  try {
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "Error while verifying paypal payment",
    });
  }
}
