import { Button } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="relative h-[80vh] w-full bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-amber-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-orange-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-200 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="content-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-serif text-gray-900 leading-tight">
                  Handcrafted
                  <span className="block text-amber-600">Candles</span>
                </h1>
                <p className="text-xl text-gray-700 max-w-md">
                  Premium soy wax candles with natural fragrances, perfect for creating a cozy atmosphere in your home.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <LocalizedClientLink href="/products">
                  <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg font-medium border-2 border-gray-900 hover:border-gray-800 transition-all duration-200">
                    SHOP NOW
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </LocalizedClientLink>
                <LocalizedClientLink href="/collections">
                  <Button variant="secondary" className="px-8 py-4 text-lg font-medium border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200">
                    EXPLORE COLLECTIONS
                  </Button>
                </LocalizedClientLink>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative w-full h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                  {/* Candle Display */}
                  <div className="relative">
                    {/* Main Candle */}
                    <div className="w-32 h-48 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full shadow-lg relative">
                      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-orange-400 rounded-full"></div>
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></div>
                    </div>
                    
                    {/* Side Candles */}
                    <div className="absolute -left-8 top-8 w-16 h-24 bg-gradient-to-b from-amber-100 to-amber-200 rounded-full shadow-md"></div>
                    <div className="absolute -right-8 top-12 w-20 h-32 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full shadow-md"></div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-amber-300 rounded-full opacity-60"></div>
                    <div className="absolute -bottom-2 -right-6 w-6 h-6 bg-orange-300 rounded-full opacity-60"></div>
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