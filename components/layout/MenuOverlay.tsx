"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { CurrencySelect } from "@/components/ui/CurrencySelect";
import { TLink } from "@/components/ui/TLink";
import { menuNav, site } from "@/lib/site";
import { useOverlay } from "@/lib/store/shop";
import { useDialog } from "@/lib/useDialog";
import { cn, EASE_CURTAIN, EASE_LUXE, pad } from "@/lib/utils";

const secondary = [
  { label: "Your Account", href: "/account" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Contact", href: "/contact" },
  { label: "Shipping & Returns", href: "/client-services/shipping-returns" },
];

export function MenuOverlay() {
  const { overlay, close } = useOverlay();
  const open = overlay === "menu";
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useDialog(open, close, ref);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 bg-ink text-ivory"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.95, ease: EASE_CURTAIN }}
        >
          <div className="grid h-full lg:grid-cols-[minmax(0,1fr)_38vw]">
            <div className="gutter flex h-full flex-col justify-between overflow-y-auto pt-24 pb-8 md:pt-32 md:pb-12" data-lenis-prevent>
              <nav aria-label="Collections">
                <ul className="group/menu">
                  {menuNav.map((item, i) => (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "105%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "105%", transition: { duration: 0.4, ease: EASE_CURTAIN } }}
                        transition={{ duration: 1.1, delay: 0.3 + i * 0.06, ease: EASE_LUXE }}
                      >
                        <TLink
                          href={item.href}
                          onMouseEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          className="group/item flex items-baseline gap-5 py-1.5 transition-opacity duration-500 group-hover/menu:opacity-35 hover:!opacity-100 focus-visible:!opacity-100 md:gap-8"
                        >
                          <span className="eyebrow w-6 text-gold">{pad(i + 1)}</span>
                          <span className="display text-[2.35rem] transition-transform duration-700 ease-luxe group-hover/item:translate-x-3 sm:text-5xl md:text-[4.25rem]">
                            {item.label}
                          </span>
                        </TLink>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-12 flex flex-col gap-8 border-t border-ivory/15 pt-8 md:flex-row md:items-end md:justify-between"
              >
                <ul className="grid grid-cols-2 gap-x-10 gap-y-3 md:flex md:gap-8">
                  {secondary.map((s) => (
                    <li key={s.href}>
                      <TLink href={s.href} className="eyebrow link-draw whitespace-nowrap text-ivory/70 hover:text-ivory">
                        {s.label}
                      </TLink>
                    </li>
                  ))}
                </ul>
                <CurrencySelect className="text-ivory" label="Ship to" />
              </motion.div>
            </div>

            <div className="relative hidden overflow-hidden lg:block">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: EASE_LUXE }}
                >
                  <Image
                    src={menuNav[active].image}
                    alt=""
                    fill
                    sizes="38vw"
                    className="object-cover"
                    style={{ objectPosition: "50% 30%" }}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
              <div className={cn("absolute inset-x-0 bottom-0 flex items-end justify-between p-10")}>
                <p className="eyebrow text-ivory/80">{menuNav[active].label}</p>
                <p className="eyebrow text-ivory/50">{site.season}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
