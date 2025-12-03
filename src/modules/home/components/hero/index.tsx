import { Button } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div
      className="
        relative
        min-h-screen
        md:min-h-0
        md:h-[80vh]
        w-full
        pt-[calc(env(safe-area-inset-top)+64px)]
        lg:pt-0
        pb-[calc(env(safe-area-inset-bottom)+8px)] lg:pb-0
        bg-gradient-to-br
        from-[rgb(var(--color-primary))]
        to-[rgb(var(--color-accent))]
        overflow-hidden
      "
    >

      {/* Background Pattern / Blobs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-[rgb(var(--color-secondary))] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-[rgb(var(--color-gold))] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[rgb(var(--color-highlight))] rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-serif text-[rgb(var(--color-muted))] leading-tight">
                  Handcrafted
                  <span className="block text-[rgb(var(--color-secondary))]">
                    Candles
                  </span>
                </h1>

                <p className="text-xl text-[rgb(var(--color-highlight))] max-w-md">
                  Premium soy wax candles with natural fragrances, perfect for creating a cozy atmosphere in your home.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <LocalizedClientLink href="/products">
                  <Button
                    className="bg-[rgb(var(--color-gold))] hover:bg-[rgb(var(--color-highlight))] text-white px-8 py-4 text-lg font-medium"
                  >
                    SHOP NOW
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </LocalizedClientLink>

                <LocalizedClientLink href="/collections">
                  <Button
                    variant="secondary"
                    className="px-8 py-4 text-lg font-medium"
                  >
                    EXPLORE COLLECTIONS
                  </Button>
                </LocalizedClientLink>
              </div>
            </div>

            {/* Right Section — Candle Display */}
            <div className="relative">
              <div className="relative w-full h-[500px] bg-[rgb(var(--color-accent))] rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--color-accent))] to-[rgb(var(--color-primary))] flex items-center justify-center">

                  {/* Candle Illustration */}
                  <div className="relative">

                    {/* Main Candle */}
                    <div className="w-32 h-48 bg-gradient-to-b from-[rgb(var(--color-highlight))] to-[rgb(var(--color-secondary))] rounded-full shadow-lg relative">
                      {/* Wick */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-6 bg-[rgb(var(--color-text))]"></div>
                      {/* Flame */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-4 h-6 bg-gradient-to-t from-[rgb(var(--color-gold))] to-[rgb(var(--color-muted))] rounded-full animate-pulse"></div>
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-2 h-3 bg-[rgb(var(--color-background))] rounded-full animate-pulse"></div>
                    </div>

                    {/* Side Candles */}
                    <div className="absolute -left-8 top-8 w-16 h-24 bg-gradient-to-b from-[rgb(var(--color-secondary))] to-[rgb(var(--color-gold))] rounded-full shadow-md">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-[rgb(var(--color-text))]"></div>
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-4 bg-gradient-to-t from-[rgb(var(--color-gold))] to-[rgb(var(--color-muted))] rounded-full opacity-80"></div>
                    </div>
                    
                    <div className="absolute -right-8 top-12 w-20 h-32 bg-gradient-to-b from-[rgb(var(--color-gold))] to-[rgb(var(--color-secondary))] rounded-full shadow-md">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-[rgb(var(--color-text))]"></div>
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-3 h-5 bg-gradient-to-t from-[rgb(var(--color-gold))] to-[rgb(var(--color-muted))] rounded-full opacity-80"></div>
                    </div>

                    {/* Decorative Blobs */}
                    <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-[rgb(var(--color-highlight))] rounded-full opacity-30"></div>
                    <div className="absolute -bottom-2 -right-6 w-6 h-6 bg-[rgb(var(--color-gold))] rounded-full opacity-30"></div>

                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default Hero