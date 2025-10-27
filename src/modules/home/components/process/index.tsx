const Process = () => {
  const steps = [
    {
      image: "/api/placeholder/200/200",
      title: "Quality",
      description: "We source only the finest natural soy wax and premium essential oils"
    },
    {
      image: "/api/placeholder/200/200", 
      title: "Raw Materials",
      description: "Hand-selected ingredients from trusted suppliers around the world"
    },
    {
      image: "/api/placeholder/200/200",
      title: "Handcrafting",
      description: "Each candle is carefully hand-poured using traditional techniques"
    },
    {
      image: "/api/placeholder/200/200",
      title: "Testing",
      description: "Every candle is tested for quality, burn time, and fragrance throw"
    }
  ]

  return (
    <div className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="content-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-gray-900 mb-4">Our Crafting Process</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From raw materials to finished product, every step is carefully executed to ensure the highest quality candles.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-amber-100 to-orange-200 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-200">
                  <div className="w-20 h-20 bg-amber-300 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 -right-4 w-8 h-0.5 bg-amber-300"></div>
                )}
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Process
