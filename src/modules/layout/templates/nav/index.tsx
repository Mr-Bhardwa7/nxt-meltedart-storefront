import { Suspense } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"

export default async function Nav() {

  return (
    <>
      {/* ---------------------- DESKTOP NAV ---------------------- */}
      <div className="sticky top-0 inset-x-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200 hidden md:block">
        <header className="relative h-20 mx-auto">
          <nav className="content-container flex items-center justify-between w-full h-full">

            {/* Left: Logo */}
            <LocalizedClientLink
              href="/"
              className="text-3xl font-light tracking-wide hover:opacity-80 transition-opacity"
            >
              <span className="text-[rgb(var(--color-text))]">Melted</span>
              <span className="text-[rgb(var(--color-primary))] font-medium">Art</span>
            </LocalizedClientLink>

            {/* Right: Links + Cart */}
            <div className="flex items-center gap-x-8">
              <LocalizedClientLink
                className="text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] font-medium transition-colors duration-300"
                href="/store"
              >
                Shop
              </LocalizedClientLink>

              <LocalizedClientLink
                className="text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] font-medium transition-colors duration-300"
                href="/account"
              >
                Account
              </LocalizedClientLink>

              <Suspense fallback={<div className="text-sm">0</div>}>
                <CartButton />
              </Suspense>
            </div>

          </nav>
        </header>
      </div>

      {/* ---------------------- MOBILE TOP BAR ---------------------- */}
      <div className="sticky top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 md:hidden">
        <header className="content-container py-3">

          {/* Logo */}
          <div className="flex justify-center items-center pb-2">
            <LocalizedClientLink
              href="/"
              className="text-2xl font-light tracking-wide hover:opacity-80 transition-opacity"
            >
              <span className="text-[rgb(var(--color-text))]">Melted</span>
              <span className="text-[rgb(var(--color-primary))] font-medium">Art</span>
            </LocalizedClientLink>
          </div>
        </header>
      </div>

      {/* ---------------------- MOBILE BOTTOM NAV ---------------------- */}
      <div
        className="
          fixed bottom-0 inset-x-0 z-50 md:hidden
          bg-white/90 backdrop-blur-lg border-t border-gray-300
          h-16 flex items-center justify-around
        "
      >
        {/* Home */}
        <LocalizedClientLink 
          href="/" 
          className="flex flex-col items-center text-xs text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9.5L12 4l9 5.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
          </svg>
          Home
        </LocalizedClientLink>
        
        {/* Shop */}
        <LocalizedClientLink 
          href="/store" 
          className="flex flex-col items-center text-xs text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 9h14l1 12H4L5 9z" />
          </svg>
          Shop
        </LocalizedClientLink>

        {/* Account */}
        <LocalizedClientLink 
          href="/account" 
          className="flex flex-col items-center text-xs text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A7 7 0 0112 15a7 7 0 016.879 2.804M12 12a5 5 0 100-10 5 5 0 000 10z" />
          </svg>
          Account
        </LocalizedClientLink>

        {/* Cart */}
        <div className="flex flex-col items-center text-xs">
          <Suspense fallback={
            <LocalizedClientLink 
              href="/cart"
              className="flex flex-col items-center text-xs text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-gold))] transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Cart
            </LocalizedClientLink>
          }>
            <CartButton />
          </Suspense>
        </div>
      </div>
    </>
  )
}