'use client'

import Link from "next/link"
import { useTranslations } from "next-intl"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { IconChevronDown, IconLoader2 } from "@tabler/icons-react"
import { useSignOut } from "@/hooks/useSignOut"

interface UserMenuProps {
  name: string
}

export default function UserMenu({ name }: UserMenuProps) {
  const t = useTranslations("Nav")
  const { signOut, signingOut } = useSignOut()
  const firstName = name.split(/\s+/)[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground bg-transparent border-none cursor-pointer hover:text-foreground transition-colors">
          {firstName}
          <IconChevronDown size={14} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link href="/dashboard">{t("dashboard")}</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={signingOut} onClick={() => signOut()}>
          {signingOut && <IconLoader2 className="animate-spin" />}
          <span>{signingOut ? t("signingOut") : t("signOut")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
