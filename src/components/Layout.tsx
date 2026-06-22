import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarFloating from '@/components/ui/NavbarFloating';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Facebook, Instagram } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    {
      "name": "Home",
      "href": "#hero"
    },
    {
      "name": "Products",
      "href": "#products"
    },
    {
      "name": "Contact",
      "href": "#contact"
    },
    {
      "name": "About",
      "href": "#about"
    },
    {
      "name": "Pricing",
      "href": "#pricing"
    },
    {
      "name": "Faq",
      "href": "#faq"
    }
  ];

  return (
    <StyleProvider buttonVariant="expand" siteBackground="noise" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloating
          logo="Comet Paints and Allied Products"
          ctaButton={{
            text: "Order Now",
            href: "#contact",
          }}
          navItems={navItems} 
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
          brand="Comet Paints and Allied Products"
          copyright="© 2006-2024 Comet Paints and Allied Products. All rights reserved."
          socialLinks={[
            {
              icon: Instagram,
              href: "#",
            },
            {
              icon: Facebook,
              href: "#",
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}