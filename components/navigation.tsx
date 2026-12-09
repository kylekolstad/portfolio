"use client";

import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Menu,
  X,
  ChevronDown,
  Blocks,
  BrainCircuit,
  Star,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./ui/logo";
import { appleEase, crispSpring, smoothSpring } from "@/lib/motion";

export function Navigation() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [navCompact, setNavCompact] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [activeNavId, setActiveNavId] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const navLinks = [
    {
      name: "About",
      id: "about",
      children: [
        { name: "What I Build", id: "about", href: "/#about", icon: Blocks },
        {
          name: "Engineering Philosophy",
          id: "engineering-philosophy",
          href: "/#engineering-philosophy",
          icon: BrainCircuit,
        },
      ],
    },
    { name: "Skills", id: "stack" },
    { name: "Experience", id: "experience" },
    {
      name: "Projects",
      id: "projects",
      children: [
        { name: "Featured Work", id: "work", href: "/#work", icon: Star },
        {
          name: "View All Projects",
          id: "projects",
          href: "/projects",
          icon: LayoutGrid,
        },
      ],
    },
    { name: "Contact", id: "contact" },
  ];
  const currentNavId = pathname.startsWith("/projects")
    ? "projects"
    : activeNavId === "engineering-philosophy"
      ? "about"
      : activeNavId === "work"
        ? "projects"
        : activeNavId;
  const closeMenus = () => {
    setOpenGroup(null);
    setMobileGroup(null);
    setMobileMenuOpen(false);
    setNavVisible(true);
  };
  const navigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    closeMenus();
    if (isHome && href.startsWith("/#")) {
      const section = document.getElementById(href.slice(2));
      if (section) {
        event.preventDefault();
        section.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
        });
      }
    }
  };
  useEffect(() => {
    setOpenGroup(null);
    setMobileGroup(null);
    setMobileMenuOpen(false);
    setNavVisible(true);
    setHoveredNavId(null);
    lastScrollY.current = window.scrollY;
    setNavCompact(window.scrollY > 80);
  }, [pathname]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenGroup(null);
        setMobileGroup(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.42;
      let currentId: string | null = null;

      for (const id of [
        "about",
        "engineering-philosophy",
        "stack",
        "experience",
        "work",
        "contact",
      ]) {
        const section = document.getElementById(id);
        if (!section) continue;

        const top = section.getBoundingClientRect().top + window.scrollY;
        const bottom = top + section.offsetHeight;

        if (viewportAnchor >= top && viewportAnchor < bottom) {
          currentId = id;
          break;
        }
      }

      setActiveNavId(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    const getScrollY = () => {
      return (
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0
      );
    };

    const updateNavVisibility = () => {
      const currentScrollY = getScrollY();
      const isMobile = window.matchMedia("(max-width: 1023px)").matches;

      setNavCompact(currentScrollY > 80);

      if (!isMobile) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        ticking.current = false;
        return;
      }

      if (mobileMenuOpen) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        ticking.current = false;
        return;
      }

      if (currentScrollY <= 24) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        ticking.current = false;
        return;
      }

      const scrollDelta = currentScrollY - lastScrollY.current;

      if (Math.abs(scrollDelta) > 6) {
        setNavVisible(scrollDelta < 0);
        lastScrollY.current = currentScrollY;
      }

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateNavVisibility);
        ticking.current = true;
      }
    };

    lastScrollY.current = getScrollY();

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        ref={navRef}
        aria-label="Main navigation"
        initial={{ y: -90, opacity: 0 }}
        animate={{
          y: navVisible ? 0 : -96,
          opacity: navVisible ? 1 : 0,
        }}
        transition={{ duration: 0.42, ease: appleEase }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 lg:py-4 pointer-events-none"
      >
        <motion.div
          className="mx-auto w-full pointer-events-auto"
          initial={false}
          animate={{
            maxWidth: navCompact ? "64rem" : "80rem",
          }}
          transition={smoothSpring}
        >
          <motion.div
            initial={false}
            animate={{
              minHeight: navCompact ? 44 : 52,
              boxShadow: navCompact
                ? "0 18px 45px rgba(0, 0, 0, 0.10)"
                : "0 0 0 rgba(0, 0, 0, 0)",
            }}
            transition={smoothSpring}
            className={`relative grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 py-3 lg:min-h-[45px] rounded-full ${
              navCompact
                ? "border border-border/80 bg-muted/35 backdrop-blur-md"
                : "bg-transparent dark:bg-transparent"
            }`}
          >
            <div className="flex items-center min-w-0">
              <Link
                href="/"
                onClick={(event) => {
                  closeMenus();
                  if (isHome) {
                    event.preventDefault();
                    window.scrollTo({
                      top: 0,
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches
                        ? "instant"
                        : "smooth",
                    });
                  }
                }}
                className="flex items-center min-w-0 hover:text-[var(--accent-indigo)]"
                aria-label="Home"
              >
                <Logo className="text-sm lg:text-[15px]" />
              </Link>
            </div>

            <div
              className="hidden lg:flex items-center justify-center gap-1 text-sm font-medium"
              onMouseLeave={() => setHoveredNavId(null)}
            >
              {navLinks.map((link) => {
                const isActive = currentNavId === link.id;
                const expanded = openGroup === link.id;
                const classes = `relative inline-flex items-center whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium leading-5 hover:text-[var(--accent-indigo)] ${isActive ? "text-[var(--accent-indigo)]" : "text-[#3f4154] dark:text-muted-foreground"}`;
                const content = (
                  <>
                    {hoveredNavId === link.id && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 rounded-lg bg-[var(--accent-indigo)]/12 dark:bg-neutral-700/80"
                        transition={crispSpring}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      {link.name}
                      {link.children && (
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                      )}
                    </span>
                  </>
                );
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredNavId(link.id);
                      setOpenGroup(link.children ? link.id : null);
                    }}
                    onMouseLeave={() =>
                      setOpenGroup((current) =>
                        current === link.id ? null : current,
                      )
                    }
                    onBlur={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget as Node,
                        )
                      )
                        setOpenGroup((current) =>
                          current === link.id ? null : current,
                        );
                    }}
                  >
                    {link.children ? (
                      <button
                        type="button"
                        className={classes}
                        aria-expanded={expanded}
                        aria-controls={`desktop-${link.id}`}
                        onClick={() => setOpenGroup(link.id)}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowDown") {
                            event.preventDefault();
                            setOpenGroup(link.id);
                            requestAnimationFrame(() =>
                              document
                                .querySelector<HTMLElement>(
                                  `#desktop-${link.id} a`,
                                )
                                ?.focus(),
                            );
                          }
                        }}
                      >
                        {content}
                      </button>
                    ) : (
                      <Link
                        className={classes}
                        href={`/#${link.id}`}
                        onClick={(event) => navigate(event, `/#${link.id}`)}
                      >
                        {content}
                      </Link>
                    )}
                    <AnimatePresence>
                      {link.children && expanded && (
                        <motion.div
                          id={`desktop-${link.id}`}
                          initial={{ opacity: 0, y: -8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -5, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: appleEase }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64"
                        >
                          <div className="rounded-xl border border-border bg-popover text-popover-foreground p-2 shadow-xl">
                            {link.children.map((child) => (
                              <Link
                                key={child.id}
                                href={child.href}
                                scroll={child.href !== "/projects"}
                                onClick={(event) => navigate(event, child.href)}
                                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-accent hover:text-[var(--accent-indigo)] ${(isHome ? activeNavId === child.id : child.id === "projects" && pathname.startsWith("/projects")) ? "text-[var(--accent-indigo)]" : "text-muted-foreground"}`}
                              >
                                <child.icon className="h-4 w-4 shrink-0" />
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
              <div className="hidden lg:flex items-center gap-1 sm:gap-2">
                <a
                  href="https://github.com/kylekolstad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://linkedin.com/in/kylekolstad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <button
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Toggle theme"
                className="p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
              >
                {mounted && resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen((open) => !open);
                  setNavVisible(true);
                }}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: appleEase }}
              className="fixed inset-0 z-40 lg:hidden bg-background/30 backdrop-blur-[2px]"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{
                opacity: 0,
                y: -14,
                scale: 0.965,
                filter: "blur(8px)",
              }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, scale: 0.97, filter: "blur(8px)" }}
              transition={{
                duration: 0.34,
                ease: appleEase,
                opacity: { duration: 0.24, ease: "easeOut" },
              }}
              className="fixed left-4 right-4 top-[76px] z-50 lg:hidden bg-white/92 backdrop-blur-xl border border-black/10 rounded-xl shadow-xl max-h-[calc(100dvh-96px)] overflow-y-auto dark:border-neutral-800 dark:bg-neutral-800"
            >
              <div className="flex flex-col p-2">
                {navLinks.map((link) => {
                  const active = currentNavId === link.id;
                  const expanded = mobileGroup === link.id;
                  const classes = `w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium rounded-lg hover:bg-background/70 ${active ? "text-[var(--accent-indigo)]" : "text-[#3f4154] dark:text-muted-foreground"}`;
                  return (
                    <div key={link.id}>
                      {link.children ? (
                        <>
                          <button
                            type="button"
                            className={classes}
                            aria-expanded={expanded}
                            aria-controls={`mobile-${link.id}`}
                            onClick={() =>
                              setMobileGroup(expanded ? null : link.id)
                            }
                          >
                            {link.name}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                            />
                          </button>
                          {expanded && (
                            <div
                              id={`mobile-${link.id}`}
                              className="ml-4 border-l border-border pl-2"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.id}
                                  href={child.href}
                                  scroll={child.href !== "/projects"}
                                  onClick={(event) =>
                                    navigate(event, child.href)
                                  }
                                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm hover:bg-accent ${(isHome ? activeNavId === child.id : child.id === "projects" && pathname.startsWith("/projects")) ? "text-[var(--accent-indigo)]" : "text-muted-foreground"}`}
                                >
                                  <child.icon className="h-4 w-4 shrink-0" />
                                  {child.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          href={`/#${link.id}`}
                          onClick={(event) => navigate(event, `/#${link.id}`)}
                          className={classes}
                        >
                          {link.name}
                        </Link>
                      )}
                    </div>
                  );
                })}

                <div className="flex items-center justify-between px-4 pt-4 mt-2 border-t border-border/50">
                  <span className="text-xs font-mono text-muted-foreground">
                    connect
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href="https://github.com/kylekolstad"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
                    >
                      <Github className="w-4 h-4" />
                    </a>

                    <a
                      href="https://linkedin.com/in/kylekolstad"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-2 rounded-lg text-[#252737] hover:text-[var(--accent-indigo)] dark:text-foreground/80 dark:hover:text-[var(--accent-indigo)]"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
