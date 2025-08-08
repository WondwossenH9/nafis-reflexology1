import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Contrast, Type } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useAccessibility } from "@/hooks/use-accessibility";

const Navigation = () => {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const { t, lang, setLang } = useI18n();
  const { toggleHighContrast, toggleLargeFont } = useAccessibility();

  const navItems = [
    { name: t("nav_home"), href: "/" },
    { name: t("nav_about"), href: "/about" },
    { name: t("nav_services"), href: "/services" },
    { name: t("nav_blog"), href: "/blog" },
    { name: t("nav_reviews"), href: "/testimonials" },
    { name: t("nav_faq"), href: "/faq" },
    { name: t("nav_contact"), href: "/contact" },
    { name: t("nav_shop"), href: "/shop" },
    { name: t("nav_portal"), href: "/portal" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold text-brand-pink-600 cursor-pointer">
                Nafis Reflexology
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link key={item.name} href={item.href}>
                <a
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-brand-pink-600"
                      : "text-gray-700 hover:text-brand-pink-600"
                  }`}
                >
                  {item.name}
                </a>
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" title="Toggle high contrast" onClick={toggleHighContrast}>
                <Contrast className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" title="Toggle large font" onClick={toggleLargeFont}>
                <Type className="h-4 w-4" />
              </Button>
              <select
                aria-label="Language selector"
                value={lang}
                onChange={(e) => setLang(e.target.value as any)}
                className="text-sm border rounded px-2 py-1"
              >
                <option value="en">EN</option>
                <option value="am">AM</option>
              </select>
            </div>
            <Link href="/booking">
              <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white px-6 py-2 rounded-full text-sm font-medium">
                {t("cta_book_now")}
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <a
                        className={`block px-3 py-2 text-base font-medium ${
                          isActive(item.href)
                            ? "text-brand-pink-600"
                            : "text-gray-700 hover:text-brand-pink-600"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    </Link>
                  ))}
                  <div className="px-3 py-2 flex items-center gap-2">
                    <select
                      aria-label="Language selector"
                      value={lang}
                      onChange={(e) => setLang(e.target.value as any)}
                      className="text-sm border rounded px-2 py-1 flex-1"
                    >
                      <option value="en">EN</option>
                      <option value="am">AM</option>
                    </select>
                    <Button variant="outline" size="icon" onClick={toggleHighContrast}>HC</Button>
                    <Button variant="outline" size="icon" onClick={toggleLargeFont}>A+</Button>
                  </div>
                  <div className="px-3 py-2">
                    <Link href="/booking">
                      <Button 
                        className="w-full bg-brand-pink-600 hover:bg-brand-pink-700 text-white px-6 py-2 rounded-full text-sm font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        {t("cta_book_now")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
