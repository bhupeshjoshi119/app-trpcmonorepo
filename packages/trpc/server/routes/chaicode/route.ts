import { z } from "../../schema";
import { publicProcedure, router } from "../../trpc";

const greetingRouter = router({
  sayHello: publicProcedure
    .meta({openapi:{method:'GET',path:'/chaicode/greeting/say-hello'}})
    .input(z.object({email:z.email(),name:z.string()}))
    .output(z.object({message:z.string(),name:z.string().min(2).max(100)}))
    .query(async ({input})=>{
      return {
        message:`Hello Mr. ${input.email} and your name is ${input.name}`,
        name: input.name
      }
    }),
  getQuery: publicProcedure
    .input(z.object({hello:z.string()}))
    .output(z.object({greeting:z.string()}))
    .query(async ({input})=>{
      return {
        greeting: input.hello
      }
    }),
});

export const chaicodeRouter = router({
  greeting: greetingRouter,
  getQuery: publicProcedure
    .meta({openapi:{method:'GET',path:'/chaicode/get-query'}})
    .input(z.object({des:z.string()}))
    .output(z.object({description:z.string()}))
    .query(async ({input})=>{
      return {
        description: input.des
      }
    }),
});
