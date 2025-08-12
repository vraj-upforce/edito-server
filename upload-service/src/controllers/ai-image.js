import { uploadMediaToCloudinary } from "../utils/cloudinary.js";
import Media from "../models/media.js";
import axios from "axios";
import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "fs";
import * as path from "path";
import { dirName } from "../server.js";
import { v2 as cloudinary } from "cloudinary";
const stability_api_key = process.env.STABILITY_API_KEY;
const stability_engine_id = "stable-diffusion-v1-6";
const stability_api_host = "https://api.stability.ai";

export const generateImage = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.user;
    const res = await axios.post(
      `${stability_api_host}/v1/generation/${stability_engine_id}`
    );
  } catch (error) {}
};
export const generateImageWithGemini = async (req, res, next) => {
  const { prompt } = req.body;
  const { userId } = req.user;
  if (!prompt) {
    return res
      .status(404)
      .json({ success: false, message: "prompt not found" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: prompt,
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });
    console.log("response", response);
    for (const part of response.candidates[0].content.parts) {
      console.log("part", part);
      if (part.text) {
        console.log("text generate by gemini", part.text);
        // return res.status(200).json({success:true,data:part.text});
      } else if (part.inlineData) {
        const imageData = part.inlineData.data;
        console.log("mime type", part.inlineData.mimeType);
        const buffer = Buffer.from(imageData, "base64");

        const base64 = `data:image/png;base64,${buffer.toString("base64")}`;
        const ress = await cloudinary.uploader.upload(base64, {
          resource_type: "auto",
          folder: "edito",
        });
        const newlyCreatedMedia = new Media({
          userId: userId,
          name: `ai-generated-${Date.now()}`,
          cloudinaryId: ress.public_id,
          url: ress.secure_url,
          mimetype: "image/png",
          size: buffer.length,
          width: 1024,
          height: 1024,
        });
        await newlyCreatedMedia.save();

        return res.status(200).json({
          success: true,
          data: newlyCreatedMedia,
          prompt,
          message: "ai image generated successfully",
        });
      }
    }
    // const newlyCreatedMedia = new Media({
    //   userId: userId,
    //   name: `ai-generated-${Date.now()}`,
    //   cloudinaryId: "c8ykclxdvwhx8zffxf2f",
    //   url: "https://res.cloudinary.com/dqnalklng/image/upload/v1753261080/edito/c8ykclxdvwhx8zffxf2f.png",
    //   mimetype: "image/png",
    //   size: 500,
    //   width: 1024,
    //   height: 1024,
    // });
    // await newlyCreatedMedia.save();

    // return res.status(200).json({
    //   success: true,
    //   data: newlyCreatedMedia,
    //   prompt,
    //   message: "ai image generated successfully",
    // });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message || "error creating media with ai",
    });
  }
};
