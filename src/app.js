import express from 'express';
import cors from 'cors';
import router from "./routes/index.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/error.middleware.js";
import ApiResponse from './utils/ApiResponse.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res
    .status(200)
    .json(ApiResponse.success("🚀 WhatsApp Backend API is running!", null));
});

app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

export default app;