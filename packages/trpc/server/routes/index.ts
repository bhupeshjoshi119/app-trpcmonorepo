import { healthRouter } from "./health/route";
import { chaicodeRouter } from "./chaicode/route";
import { authRouter } from "./auth/route";

export const routes = {
  health: healthRouter,
  chaicode: chaicodeRouter,
  auth: authRouter,
} as const;
