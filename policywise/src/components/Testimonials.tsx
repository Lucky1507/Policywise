import Image from 'next/image'

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Emily Tara',
            image: '/emily.png',
            quote: 'The claims process was fast and simple. I appreciated the constant updates and friendly service.',
            highlight: false,
        },
        {
            name: 'Ethan Johnson',
            image: '/ethan.png',
            quote: 'I was impressed by how easy it was to get a quote and understand my coverage options. The team was very helpful.',
            highlight: true,
        },
        {
            name: 'Sophie Lane',
            image: '/sophie.png',
            quote: 'Their business insurance plan gave me peace of mind knowing my company is protected.',
            highlight: false,
        },
    ]

    return (
        <section className="pt-32 pb-20 bg-white relative overflow-hidden">
            {/* Background Text with Proper Spacing */}
                <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none"> 
                <div className="text-gray-800 text-6xl md:text-9xl font-Urbanist font-bold opacity-5 select-none whitespace-nowrap">
                    Testimonials
                </div>
            </div>

            <div className="container mx-auto px-4 text-center relative z-10">
                <span className="inline-block px-6 py-2 rounded-full border border-[#0A1D5E] bg-[#f3f3f3] text-[#0A1D5E] text-sm font-Urbanist mb-4">
                    Testimonials
                </span>
                <h2 className="text-4xl md:text-5xl font-Urbanist font-bold text-[#0A1D5E] mt-2">
                    Hear From Our Happy Customers
                </h2>
                
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-20">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index} 
                            className={`bg-white p-8 rounded-lg shadow-lg border-t-8 ${
                                testimonial.highlight 
                                    ? 'border-[#FF6B00] transform scale-125' 
                                    : 'border-[#FF6B00]'
                            } transition-all duration-300 hover:shadow-xl`}
                        >
                            {/* Profile with Photo Effect */}
                            <div className="flex items-center gap-4 mb-4">
                                <div className="relative mb-4">
                                    <div className="absolute inset-0 bg-[#FF6B00] opacity-10 rounded-full blur-md"></div>
                                    <Image 
                                        src={testimonial.image} 
                                        alt={testimonial.name} 
                                        width={100} 
                                        height={100} 
                                        className="rounded-full border-4 border-white shadow-md relative z-10"/>
                                </div>
                                <p className="font-Urbanist text-xl text-[#0A1D5E]">{testimonial.name}</p>
                            </div>
                            
                            <p className="text-gray-600 text-left">"{testimonial.quote}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials