'use client'

import { trpc } from "~/trpc/client";

export function ClientSection() {
  const [data] = trpc.chaicode.greeting.getQuery.useSuspenseQuery({ hello: 'world' })

  return <h2>Client: {data.greeting}</h2>
}
