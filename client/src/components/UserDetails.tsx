import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronRight, Loader2, Mail, Save, User, X } from "lucide-react";

import { toast } from "./hooks/use-toast";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { API_URL, USER_TOKEN_KEY } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface UserDetailsProps {
  variant?: "icon" | "row";
}

function UserDetails({ variant = "icon" }: UserDetailsProps) {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [initialUsername, setInitialUsername] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem(USER_TOKEN_KEY);
    if (!token) return;

    let active = true;
    axios
      .get(`${API_URL}/user`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (!active) return;
        setUsername(res.data.user.username);
        setInitialUsername(res.data.user.username);
        setEmail(res.data.user.email);
      })
      .catch((err) => {
        console.error(err);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleUpdate = async () => {
    if (!username.trim()) {
      toast({
        title: "Name can't be empty",
        description: "Add a name we can use for your account.",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    try {
      await axios.put(
        `${API_URL}/user/update`,
        { username: username.trim() },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem(USER_TOKEN_KEY)}`,
          },
        }
      );
      setInitialUsername(username.trim());
      toast({
        title: "Profile updated",
        description: "Your details are saved.",
        variant: "success",
      });
      setOpen(false);
    } catch (err) {
      console.error(err);
      toast({
        title: "Couldn't save your changes",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const initial = (username || initialUsername || "").trim().charAt(0).toUpperCase();

  const avatar = (size: "sm" | "lg") => (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-[#DDF45B] font-display font-semibold text-[#171512]",
        size === "sm" ? "h-full w-full text-base" : "h-16 w-16 text-3xl"
      )}
    >
      {initial || <User className={size === "sm" ? "h-[18px] w-[18px]" : "h-7 w-7"} />}
    </span>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {variant === "row" ? (
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3 text-left transition hover:border-ink"
          >
            <span className="h-10 w-10 overflow-hidden rounded-full">{avatar("sm")}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Signed in
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold text-ink">
                {username || "Your account"}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Account settings"
            title="Account settings"
            className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-line bg-cream text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
          >
            {avatar("sm")}
          </button>
        )}
      </SheetTrigger>

      <SheetContent
        side="right"
        showClose={false}
        className="w-full gap-0 border-l border-line bg-paper p-0 sm:max-w-[440px]"
      >
        <SheetHeader className="flex-row items-start justify-between gap-4 border-b border-line px-6 py-5 text-left">
          <div>
            <SheetTitle className="font-display text-[2rem] font-normal leading-none tracking-[-0.03em]">
              Your account
            </SheetTitle>
            <SheetDescription className="mt-2 text-sm text-muted-foreground">
              A few details, kept up to date.
            </SheetDescription>
          </div>
          <SheetClose asChild>
            <button
              type="button"
              aria-label="Close account settings"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-cream text-ink transition hover:bg-ink hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </SheetClose>
        </SheetHeader>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleUpdate();
          }}
          className="flex flex-1 flex-col overflow-y-auto px-6 py-6"
        >
          <div className="flex items-center gap-4 rounded-[1.5rem] border border-line bg-cream p-4">
            <span className="h-16 w-16 overflow-hidden rounded-full">{avatar("lg")}</span>
            <div className="min-w-0">
              <p className="truncate font-display text-2xl leading-tight">
                {username || "Modern Mart shopper"}
              </p>
              <p className="mt-1 truncate text-sm text-muted-foreground">{email}</p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="account-email"
                className="eyebrow text-[11px] text-muted-foreground"
              >
                Email address
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="account-email"
                  value={email}
                  readOnly
                  className="cursor-default pl-11 text-muted-foreground opacity-80"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Your email is used for sign-in and can't be changed here.
              </p>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="account-username"
                className="eyebrow text-[11px] text-muted-foreground"
              >
                Display name
              </Label>
              <Input
                id="account-username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="What should we call you?"
                autoComplete="name"
              />
              <p className="text-xs text-muted-foreground">
                This is the name shown on your product reviews.
              </p>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <Button type="submit" size="lg" disabled={saving} className="h-14 w-full text-base">
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save changes
                </>
              )}
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Changes apply instantly across the store.
            </p>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default UserDetails;
