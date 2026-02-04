const testimonials = [
  {
    name: "Alice Johnson",
    role: "Senior Developer",
    image: "/tom.jpg",
    content: "This platform has transformed how we approach development. The AI assistance is incredibly helpful.",
  },
  {
    name: "Bob Smith",
    role: "Product Manager",
    image: "/sth.jpg",
    content: "The automated testing and debugging features have significantly reduced our bug resolution time.",
  },
  {
    name: "Carol Williams",
    role: "CTO",
    image: "/hey.jpg",
    content: "The smart debugging tools have helped us identify and fix issues faster than ever before.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
          {/* Left Side- Header */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-5xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              What developers are saying about us
            </h2>
            <p className="text-gray-400 text-base text-xl sm:text-lg max-w-2xl mx-auto">Hear from our satisfied users and see how our platform has transformed their development workflow.</p>
          </div>

          {/* Right Side - Testimonials */}
          <div className="lg:w-1/2 w-full">
            <div className="space-y-6 sm:space-y-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl rounded-2xl">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="flex-shrink-0">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        "
                      </div>
                    </div>

                    <div className="flex-grow">
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">{testimonial.content}</p>
                      <div className="flex items-center space-x-2 space-x-3">
                        <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />

                        <div>
                          <h4 className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</h4>
                          <p className="text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>  
  );
}