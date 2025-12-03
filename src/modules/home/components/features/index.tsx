import { Button } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Features = () => {
  return (
    <div className="py-12 bg-[rgb(var(--color-background))]">
      <div className="max-w-screen-lg mx-auto">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-12 min-h-72 px-8 md:px-16 py-12 bg-gradient-to-br
          from-[rgb(var(--color-primary))]
          to-[rgb(var(--color-accent))] rounded-tr-lg md:rounded-lg overflow-hidden">
          <div className="md:max-w-md flex flex-col justify-center">
            <h1 className="text-2xl font-semibold text-white">Elevate Your Experience with Modern Elegance</h1>
            <p className="text-base text-gray-200 leading-relaxed mt-4">Laboris qui Lorem ad tempor ut reprehenderit. Nostrud anim nulla officia ea sit deserunt.</p>
          
              <LocalizedClientLink href="/collections">
              <Button
                variant="secondary"
                className="px-6 py-3 mt-6 text-lg font-medium"
              >
                SHOP NOW
              </Button>
            </LocalizedClientLink>
          </div>
          <div className="relative h-full">
            <div>
              <img src="https://readymadeui.com/images/payment-img.webp" alt="Banner Image"
                className="w-full aspect-[6/4] md:right-0 md:top-0 max-lg:bottom-0 m-auto md:absolute object-contain object-center rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Features
