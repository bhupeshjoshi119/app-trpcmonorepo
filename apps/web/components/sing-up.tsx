'use client'

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { SignupForm } from "~/components/signup-form"
import { trpc } from "~/trpc/client"

export function SingUp() {
  const router = useRouter()
  const utils = trpc.useUtils()
  const { setTheme } = useTheme()

  const signUp = trpc.auth.signUp.useMutation({
    onSuccess: () => {
      utils.invalidate()
      setTheme("light")
      router.push("/")
    },
  })

  return (
    <>
      <SignupForm
        onSubmit={async (e) => {
          e.preventDefault()
          const form = new FormData(e.currentTarget)
          const fullName = form.get("name") as string
          const email = form.get("email") as string
          const password = form.get("password") as string

          signUp.mutate({ fullName, email, password })
        }}
      />
      {signUp.isError && (
        <p className="mt-4 text-center text-sm text-destructive">{signUp.error.message}</p>
      )}
    </>
  )
}
