import express from "express";
import { v1Router } from "./router";
import { API_BASE_URL } from "../../constant";

import morgan from "morgan";

export const createServer = async (): Promise<express.Application> => {
  const app: express.Application = express();
  app.use(express.json());
  app.use(morgan("combined"));
  app.use(`${API_BASE_URL}`, v1Router);
  //Notre serveur écoute maintenant sur le port 4000
  app.listen(4000, () => {
    console.log(`[App]: Listening on PORT ${4000}`);
  });

  return app;
};
