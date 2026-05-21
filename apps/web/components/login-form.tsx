'use client'

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import Link from "next/link"
import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import {
  Field,
  FieldGroup,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"
import { trpc } from "~/trpc/client"
import { Mail, Lock, LogIn, Sparkles } from "lucide-react"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter()
  const utils = trpc.useUtils()
  const { setTheme } = useTheme()
  const signIn = trpc.auth.signIn.useMutation({
    onSuccess: () => {
      utils.invalidate()
      setTheme("light")
      router.push("/")
    },
  })

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        signIn.mutate({ email: data.get("email") as string, password: data.get("password") as string })
      }}
      {...props}
    >
      <div className="rounded-xl border bg-card p-8 shadow-sm dark:border-white/[0.06] dark:bg-white/[0.03] dark:backdrop-blur-sm">
        <div className="flex justify-center pb-6">
          <div className="relative">
            <div className="size-14 rounded-2xl bg-gradient-to-br from-[#81ecec] to-[#a29bfe] flex items-center justify-center shadow-lg shadow-[#81ecec]/20 animate-pulse">
              <LogIn className="size-6 text-[#0f0c29]" />
            </div>
            <span className="absolute -top-1 -right-1 text-sm animate-bounce">☀️</span>
          </div>
        </div>
        <FieldGroup>
          <Field>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input id="email" name="email" type="email" placeholder="you@example.com" required className="pl-10" />
            </div>
          </Field>
          <Field>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input id="password" name="password" type="password" placeholder="Your password" required className="pl-10" />
            </div>
          </Field>
          <Field>
            <Button type="submit" className="w-full bg-gradient-to-r from-[#81ecec] to-[#a29bfe] text-[#0f0c29] font-semibold hover:from-[#6dd5d5] hover:to-[#9288f5] transition-all duration-300 shadow-lg shadow-[#81ecec]/20">
              Let's go ✦
            </Button>
          </Field>
          <div className="text-center text-sm pt-1">
            <Link href="/forgot-password" className="text-muted-foreground hover:text-[#a29bfe] transition-colors duration-200">
              forgot? 🔑
            </Link>
          </div>
          <div className="text-center text-sm pt-1">
            <span className="text-muted-foreground">New here? </span>
            <Link href="/signup" className="font-medium text-[#81ecec] hover:text-[#a29bfe] transition-colors duration-200">
              join now ✨
            </Link>
          </div>
        </FieldGroup>
      </div>
      {signIn.isError && (
        <p className="text-center text-sm text-destructive">{signIn.error.message}</p>
      )}
    </form>
  )
}
