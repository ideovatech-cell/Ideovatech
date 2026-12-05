import type { ReactNode } from "react";

import { ArrowIcon } from "./Icons";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "red" | "ink";
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
}

export default function ButtonLink({
  href,
  children,
  variant = "red",
  size = "md",
  arrow = false,
  className,
}: ButtonLinkProps) {
  const classes = ["btn", variant === "ink" && "ink", size === "sm" && "sm", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={href}>
      {children}
      {arrow && <ArrowIcon />}
    </a>
  );
}
