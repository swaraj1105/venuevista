"use client";

import { useState } from "react";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar,
  NavbarButton,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MAX_COMPARE_VENUES, useCompare } from "@/hooks/use-compare";

const NAV_ITEMS = [
  { name: "Categories", link: "#categories" },
  { name: "Featured", link: "#featured" },
  { name: "Explorer", link: "#explorer" },
  { name: "Packages", link: "#packages" },
];

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { ids } = useCompare();
  const compareCount = ids.length;

  return (
    <Navbar>
      {/* Desktop Resizable Navbar */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={NAV_ITEMS} />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NavbarButton href="#compare" variant="secondary">
            <span>Compare</span>
            {compareCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-semibold text-paper">
                {compareCount}
              </span>
            )}
          </NavbarButton>
          <NavbarButton href="#enquiry" variant="primary">
            Enquire Now
          </NavbarButton>
        </div>
      </NavBody>

      {/* Mobile Resizable Navbar */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            />
          </div>
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          <div className="flex w-full flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full rounded-lg px-2 py-1.5 text-base font-medium text-ink/75 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex w-full flex-col gap-2.5 pt-2">
            <NavbarButton
              href="#compare"
              variant="outline"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full"
            >
              <span>Compare Venues</span>
              {compareCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-semibold text-paper">
                  {compareCount}/{MAX_COMPARE_VENUES}
                </span>
              )}
            </NavbarButton>
            <NavbarButton
              href="#enquiry"
              variant="primary"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full"
            >
              Enquire Now
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}