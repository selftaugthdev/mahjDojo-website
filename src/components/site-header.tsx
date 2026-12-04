"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [["Learn", "/learn"], ["Train", "/train"], ["Guides", "/guides"], ["About", "/about"]] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    background.forEach((element) => { element.inert = true; });
    document.body.classList.add("menu-open");
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); return; }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
      const first = focusable[0]; const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      background.forEach((element) => { element.inert = false; });
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return <header className="site-header"><div className="container nav-shell">
    <Link className="brand" href="/" aria-label="MahjDojo home"><span className="brand-mark" aria-hidden="true">東</span><span>MahjDojo</span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="button button--small button--ink desktop-cta" href="/#waitlist">Join the app waitlist</Link>
    <button ref={triggerRef} className="menu-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}><span aria-hidden="true" /><span aria-hidden="true" /></button>
  </div>{open && <div className="mobile-nav-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><nav ref={menuRef} id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/#waitlist" onClick={() => setOpen(false)}>Join the app waitlist</Link></nav></div>}</header>;
}
