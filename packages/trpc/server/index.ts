import { router } from "./trpc";
import { routes } from "./routes";

export const serverRouter = router(routes);

export { createContext } from "./context";
export type ServerRouter = typeof serverRouter;
