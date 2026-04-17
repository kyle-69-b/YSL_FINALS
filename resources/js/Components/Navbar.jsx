import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
  const { auth, cart } = usePage().props;

  return (
    <nav className="sticky top-0 z-[200] flex items-center justify-between px-[60px] h-[68px] bg-ysl-black/[0.97] border-b border-border-gold backdrop-blur-[12px]">
      {/* Logo */}
<Link href="/" className="flex items-center h-[68px]">
  <img
    src="/images/ysl_logo.png"
    alt="Yves Saint Laurent"
    className="h-[28px] w-auto object-contain"
  />
</Link>

      {/* Nav Links */}
      <ul className="flex gap-0 list-none">
       {[
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  auth.user
    ? { label: 'My Orders', href: '/orders' }
    : { label: 'Account', href: '/login' },
].map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="block px-5 h-[68px] leading-[68px] text-[9px] tracking-[0.25em] uppercase text-text-muted hover:text-gold transition-colors duration-300 border-b-2 border-transparent hover:border-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Cart */}
        <Link
          href="/cart"
          className="relative flex items-center gap-1.5 text-[9px] tracking-[0.22em] uppercase text-text-muted hover:text-gold transition-colors duration-300"
        >
          Bag
          {cart.count > 0 && (
            <span className="bg-gold text-ysl-black rounded-full w-4 h-4 text-[9px] font-semibold flex items-center justify-center leading-none">
              {cart.count}
            </span>
          )}
        </Link>

        {/* Auth */}
        {auth.user ? (
          <span className="text-[9px] tracking-[0.22em] uppercase text-text-muted">
            {auth.user.name}
          </span>
        ) : null}

        {/* Admin */}
        {auth.user?.is_admin && (
          <Link
            href="/admin/dashboard"
            className="text-[9px] tracking-[0.22em] uppercase text-gold-dark px-3.5 py-1.5 border border-gold-dark hover:bg-gold-dark hover:text-ysl-black transition-all duration-300"
          >
            Admin
          </Link>
        )}

        {/* Logout */}
        {auth.user && (
          <Link
            href="/logout"
            method="post"
            as="button"
            className="text-[9px] tracking-[0.22em] uppercase text-text-muted hover:text-gold transition-colors duration-300"
          >
            Sign Out
          </Link>
        )}
      </div>
    </nav>
  );
}
