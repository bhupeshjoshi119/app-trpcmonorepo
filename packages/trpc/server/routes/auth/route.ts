import UserService from "@repo/services/user";
import { publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import { authOutputSchema, signInInputSchema, signUpInputSchema } from "./model";

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

const userService = new UserService();

export const authRouter = router({
  signUp: publicProcedure
    .meta({ openapi: { method: "POST", path: getPath("/sign-up"), tags: TAGS } })
    .input(signUpInputSchema)
    .output(authOutputSchema)
    .mutation(async ({ input }) => {
      const result = await userService.createUserWithEmailAndPassword(input);
      if (!result.id) throw new Error("Failed to create user");
      return { id: result.id };
    }),

  signIn: publicProcedure
    .meta({ openapi: { method: "POST", path: getPath("/sign-in"), tags: TAGS } })
    .input(signInInputSchema)
    .output(authOutputSchema)
    .mutation(async ({ input }) => {
      const result = await userService.signInWithEmailAndPassword(input.email, input.password);
      return { id: result.id };
    }),
});
