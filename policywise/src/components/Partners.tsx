import Image from 'next/image'

const Partners = () => {
    const logos = [
        { src: '/kotak.png', alt: 'Kotak Life Insurance' },
        { src: '/liberty.png', alt: 'Liberty General Insurance' },
        { src: '/reliance.png', alt: 'Reliance General Insurance' },
        { src: '/tata.png', alt: 'Tata AIA Life Insurance' },
    ];

    return (
        <div className="py-16 bg-[#FFFFFF]">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-2xl md:text-[80px] font-Urbanist text-[#0A1D5E] mb-8">Our Business Partner:</h2>
                <div className="flex flex-wrap justify-center items-center gap-x-36 gap-y-8">
                    {logos.map((logo, index) => (
                        <Image key={index} src={logo.src} alt={logo.alt} width={260} height={100} className="opacity-700 hover:opacity-100 transition" />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Partners;