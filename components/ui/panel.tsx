import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Mystery Voice card surface with optional title / description / action header.
 * Mirrors _design-system/components/display/Card.
 */
export function Panel({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
  ...rest
}: Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  bodyClassName?: string;
}) {
  const hasHeader = title || description || action;
  return (
    <div
      className={cn(
        "rounded-lg border bg-surface-card shadow-sm animate-fade-in",
        className
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
          <div className="flex flex-col gap-0.5">
            {title && (
              <span style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>{title}</span>
            )}
            {description && (
              <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                {description}
              </span>
            )}
          </div>
          {action && <div className="flex-none">{action}</div>}
        </div>
      )}
      <div className={cn(hasHeader ? "px-5 pb-5" : "p-5", bodyClassName)}>{children}</div>
    </div>
  );
}
