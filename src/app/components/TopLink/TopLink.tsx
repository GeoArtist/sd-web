"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { opensAtTop } from "@/contexts/CurrentPathContext";

type TopLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "scroll" | "onNavigate"
> & { href: string };

/**
 * A link whose page opens at its very top (see `opensAtTop`), for server
 * components: they cannot pass the handler to `<Link>` themselves.
 */
export function TopLink({ href, ...props }: TopLinkProps) {
  return <Link href={href} {...props} {...opensAtTop(href)} />;
}
