'use client'

import Link from "next/link"
import { useState } from "react"
import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import {
  Field,
  FieldGroup,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"
import { Mail, Send, Undo2, Sparkles } from "lucide-react"

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [sent, setSent] = useState(false)

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      {...props}
    >
      <div className="rounded-xl border bg-card p-8 shadow-sm dark:border-white/[0.06] dark:bg-white/[0.03] dark:backdrop-blur-sm">
        <div className="flex justify-center pb-6">
          <div className="relative">
            <div className="size-14 rounded-2xl bg-gradient-to-br from-[#81ecec] to-[#a29bfe] flex items-center justify-center shadow-lg shadow-[#81ecec]/20 animate-pulse">
              <Send className="size-6 text-[#0f0c29]" />
            </div>
            <span className="absolute -top-1 -right-1 text-sm animate-bounce">🦉</span>
          </div>
        </div>
        <FieldGroup>
          {!sent ? (
            <>
              <Field>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="email" name="email" type="email" placeholder="you@example.com" required className="pl-10" />
                </div>
              </Field>
              <Field>
                <Button type="submit" className="w-full bg-gradient-to-r from-[#81ecec] to-[#a29bfe] text-[#0f0c29] font-semibold hover:from-[#6dd5d5] hover:to-[#9288f5] transition-all duration-300 shadow-lg shadow-[#81ecec]/20">
                  Send it ✦
                </Button>
              </Field>
            </>
          ) : (
            <Field>
              <div className="flex flex-col items-center gap-3 py-4">
                <span className="text-3xl animate-bounce">📬</span>
                <p className="text-sm text-muted-foreground text-center">Check your email!</p>
                <Button type="button" className="w-full bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border transition-all duration-200" onClick={() => setSent(false)}>
                  <Undo2 className="size-4 mr-2" /> again
                </Button>
              </div>
            </Field>
          )}
          <div className="text-center text-sm pt-2">
            <Link href="/login" className="font-medium text-[#81ecec] hover:text-[#a29bfe] transition-colors duration-200">
              ← back
            </Link>
          </div>
        </FieldGroup>
      </div>
    </form>
  )
}
