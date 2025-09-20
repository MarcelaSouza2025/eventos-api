import express from "express";
import cors from "cors";
import pino from "pino";
import pinoHttp from "pino-http";
import routes from "./routes";

const app = express();
const logger = pino();

app.use(pinoHttp({ logger }));
app.use(cors());
app.use(express.json());
app.use("/api", routes);

const port = process.env.PORT || 3000;
app.listen(port, () => logger.info(`✅ API rodando na porta ${port}`));
