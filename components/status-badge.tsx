"use client";

import { Badge } from "@/components/ui/badge";
import { useLang } from "@/components/providers";
import { t, type DictKey } from "@/lib/i18n";
import type { CallStatus } from "@/lib/types";

const variantFor: Record<CallStatus, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  scheduled: "secondary",
  queued: "secondary",
  "in-progress": "warning",
  completed: "success",
  failed: "destructive",
};

export function StatusBadge({ status }: { status: string }) {
  const { lang } = useLang();
  const s = (status as CallStatus) in variantFor ? (status as CallStatus) : "scheduled";
  const key = `status.${s}` as DictKey;
  return <Badge variant={variantFor[s]}>{t(lang, key)}</Badge>;
}
