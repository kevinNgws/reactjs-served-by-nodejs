import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import methodOverride from "method-override";

import constant from "../config/directory";

const app = express();

if (process.env.BUILD === "local") {
  require("dotenv").config();
}

app.set("http_port", process.env.APP_HTTP_PORT || 80);
app.set("https_port", process.env.APP_HTTPS_PORT || 443);
app.set("host", process.env.APP_HOST || "localhost");

app.use(express.static(constant.distDir));

app.use(cors());
if (process.env.BUILD === "local") {
  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );
} else {
  app.use(helmet());
}
app.use(compression());
app.use(methodOverride());
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use(express.static(constant.assetsDir));

export default app;
