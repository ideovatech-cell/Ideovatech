import type { ReactNode } from "react";

import { ArrowIcon } from "./Icons";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "gold" | "ink";
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function ButtonLink({
  href,
  children,
  variant = "gold",
  size = "md",
  arrow = false,
  className,
  onClick,
}: ButtonLinkProps) {
  const classes = ["btn", variant === "ink" && "ink", size === "sm" && "sm", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={href} onClick={onClick}>
      {children}
      {arrow && <ArrowIcon />}
    </a>
  );
}
