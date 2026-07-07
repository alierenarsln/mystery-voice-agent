"use client";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { useLang } from "@/components/providers";
import { t, type DictKey } from "@/lib/i18n";
import type { CallStatus } from "@/lib/types";

const toneFor: Record<CallStatus, BadgeTone> = {
  scheduled: "neutral",
  queued: "neutral",
  "in-progress": "info",
  completed: "success",
  failed: "danger",
};

export function StatusBadge({ status }: { status: string }) {
  const { lang } = useLang();
  const s = (status as CallStatus) in toneFor ? (status as CallStatus) : "scheduled";
  const key = `status.${s}` as DictKey;
  return (
    <Badge tone={toneFor[s]} dot>
      {t(lang, key)}
    </Badge>
  );
}
