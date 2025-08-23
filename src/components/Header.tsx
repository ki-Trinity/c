
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  Heart,
  PackagePlus,
  LayoutGrid,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Badge } from './ui/badge';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { itemCount } = useCart();
  const router = useRouter();

  const navLinks = [
    { href: '/', label: 'Home', icon: <LayoutGrid className="h-5 w-5" /> },
    { href: '/products', label: 'Products', icon: <ShoppingBag className="h-5 w-5" />},
    { href: '/sell', label: 'Sell', icon: <PackagePlus className="h-5 w-5" /> },
    { href: '/cart', label: 'Cart', icon: <ShoppingCart className="h-5 w-5" /> },
    { href: '/account/wishlist', label: 'Wishlist', icon: <Heart className="h-5 w-5" /> },
    { href: '/account', label: 'Account', icon: <User className="h-5 w-5" /> },
  ];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchQuery = formData.get('search') as string;
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7 text-primary"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
          <span className="text-xl font-bold text-foreground">TradeFlow</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4 items-center">
          <Input
            type="search"
            name="search"
            placeholder="Search products..."
            className="rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0 border-r-0"
          />
          <Button type="submit" className="rounded-l-none" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
        </form>

        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart" className="relative">
              {itemCount > 0 && <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-1">{itemCount}</Badge>}
              <ShoppingCart />
              <span className="sr-only">Shopping Cart</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/account/wishlist">
              <Heart />
              <span className="sr-only">Wishlist</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/account">
              <User />
              <span className="sr-only">My Account</span>
            </Link>
          </Button>
          <Button asChild>
            <Link href="/sell">
              <PackagePlus className="mr-2 h-4 w-4" />
              Sell
            </Link>
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 py-8">
                {navLinks.map(({ href, label, icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-4 text-lg font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {icon}
                    {label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
