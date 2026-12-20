import type { Account } from "@/types/api";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { LogOut } from "lucide-react";

export function AvatarPopOver({
  account,
  logout,
  children,
}: {
  account: Account;
  logout: () => void;
  children: React.ReactNode;
}) {
  return (
    <Popover>
      <PopoverTrigger aria-label="Account menu" className="rounded-lg p-1">
        {children}
      </PopoverTrigger>
      <PopoverContent align="end">
        <div className="border-b px-2 pt-1 pb-4 wrap-anywhere">
          <p className="font-semibold">{account.user.username}</p>
          <p className="text-muted-foreground">{account.user.email}</p>
        </div>
        <button
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-muted"
          onClick={logout}
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </PopoverContent>
    </Popover>
  );
}
