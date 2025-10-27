const Newsletter = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-amber-600 to-orange-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/3 w-8 h-8 bg-white rounded-full"></div>
      </div>

      <div className="content-container relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif text-white mb-4">Get $20 Off Your First Order</h2>
          <p className="text-xl text-amber-100 mb-8">
            Subscribe to our newsletter and receive exclusive discounts, new product updates, and candle care tips.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900 placeholder-gray-500"
            />
            <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              SUBSCRIBE
            </button>
          </div>
          
          <p className="text-sm text-amber-100 mt-4">
            * Valid for new customers only. Terms and conditions apply.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Newsletter
