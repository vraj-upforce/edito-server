import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import helmet from "helmet";
import express from "express";
import proxy from "express-http-proxy";
import authMiddleware from "./middleware/auth.js";
import cookieparser from "cookie-parser";
import jwt from 'jsonwebtoken'

const app = express();
//middlewares
app.use(
  cors({
    origin: ['http://localhost:3000'],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials:true
  })
);
app.use(helmet());
app.use(express.json());
app.use(cookieparser());

const proxyOptions = {
  proxyReqPathResolver: (req) => {
    return req.originalUrl.replace(/^\/v1/, "/api");
  },
  proxyErrorHandler: (err, res, next) => {
    res
      .status(500)
      .json({ message: "internal server error", error: err.message });
  },
};
const authMid=(req, res, next) => {
  const token = req.cookies["authjs.session-token"]; // The name of the Auth.js cookie

  // console.log('token',req.headers['x-token'])
//  const decodedToken=jwt.verify(token,"MU6u+YyWm6xd7+6xHNDIKuPJ0Bk+cbfmVbFhv0pbJ/Q=");
//  console.log('decodedToken',decodedToken);
  next();
}
app.use(
  "/v1/media/ai",
  authMid,
  authMiddleware,
  proxy(process.env.UPLOAD_SERVICE_URI, {
    ...proxyOptions,
  })
);
app.use(
  "/v1/media",
  authMid,
  authMiddleware,
  proxy(process.env.UPLOAD_SERVICE_URI, {
    ...proxyOptions,
    parseReqBody: false,
  })
);

app.use(
  "/v1/designs",
  authMid,
  authMiddleware,
  proxy(process.env.DESIGN_SERVICE_URI, {
    ...proxyOptions,
  })
);
app.use(
  "/v1/subscription",
  authMid,
  authMiddleware,
  proxy(process.env.SUBSCRIPTION_SERVICE_URI, {
    ...proxyOptions,
  })
);

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
  console.log("media service is running on ", process.env.UPLOAD_SERVICE_URI);
  console.log(
    "subscription service is running on ",
    process.env.SUBSCRIPTION_SERVICE_URI
  );
  console.log("design service is running on ", process.env.DESIGN_SERVICE_URI);
});
