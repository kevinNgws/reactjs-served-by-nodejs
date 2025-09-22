import path from "path";
import fs from "fs";
import http from "http";
import https from "https";

import app from "./config/express";
import routes from "./routes/index.route";
import swagger from "./config/swagger";
import * as errorHandler from "./commons/middlewares/errorHandler";
import joiErrorHandler from "./commons/middlewares/joiErrorHandler";

// enable webpack hot module replacement in development mode
import webpack from "webpack";
import webpackDevMiddleware from "webpack-dev-middleware";
import webpackHotMiddleware from "webpack-hot-middleware";
import webpackConfig from "../webpack/webpack.config.dev";

if (process.env.NODE_ENV === "development") {
  const compiler = webpack(webpackConfig);
  app.use(
    webpackDevMiddleware(compiler, {
      noInfo: true,
      publicPath: webpackConfig.output.publicPath,
    })
  );
  app.use(webpackHotMiddleware(compiler));
}

// app.enable("trust proxy");
// app.use("/", httpsRedirectMiddleware);

// Swagger API documentation
app.get("/swagger.json", (req, res) => {
  res.json(swagger);
});

// Router
app.use("/api", routes);

// Landing page
// app.get("*", httpsRedirectMiddleware);
app.get("/{*any}", (req, res, next) => {
  return res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Joi Error Handler Middleware
app.use(joiErrorHandler);

// Error Handler Middleware
app.use(errorHandler.genericErrorHandler);
app.use(errorHandler.notFound);
app.use(errorHandler.methodNotAllowed);

if (process.env.BUILD === "remote" && process.env.NODE_ENV === "production") {
  const httpsServer = https.createServer(
    {
      key: fs.readFileSync("/data/keys/stage-admin/privkey.pem"),
      cert: fs.readFileSync("/data/keys/stage-admin/fullchain.pem"), // cert.pem
    },
    app
  );

  httpsServer.listen(app.get("https_port"), () => {
    console.log(
      `HTTPS Server running at https://${app.get("host")}:${app.get(
        "https_port"
      )}`
    );
  });
} else {
  const httpServer = http.createServer(app);
  httpServer.listen(app.get("http_port"), app.get("host"), () => {
    console.log(
      `HTTP Server running at http://${app.get("host")}:${app.get("http_port")}`
    );
  });
}

export default app;
