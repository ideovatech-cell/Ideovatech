import type { ReactNode } from "react";

import { ArrowIcon } from "./Icons";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "red" | "ink";
  size?: "md" | "sm";
  arrow?: boolean;
}

export default function ButtonLink({
  href,
  children,
  variant = "red",
  size = "md",
  arrow = false,
}: ButtonLinkProps) {
  const classes = ["btn", variant === "ink" && "ink", size === "sm" && "sm"]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={href}>
      {children}
      {arrow && <ArrowIcon />}
    </a>
  );
}
