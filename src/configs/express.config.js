import cors from "cors";
import helmet from "helmet";
import express from "express";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;