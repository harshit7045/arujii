"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/ui/container"
import { AnimatedButton } from "@/components/ui/animated-button"
import { GradientText } from "@/components/ui/gradient-text"
import { Particles, GradientOrb } from "@/components/ui/floating-elements"
import { Ambulance, Scan, Activity, Network, CheckCircle2, ArrowRight } from "lucide-react" // Icons
import Image from "next/image"
import { motion } from "framer-motion"
import { EnquiryModal } from "@/components/enquiry-modal"
import { useState } from "react"
import Link from "next/link"

const products = [
    {
        id: "smart-ambulance",
        title: "Smart Ambulance Conversion",
        description: "Transforming standard ambulances into smart, connected life-saving units. We upgrade legacy fleets with IoT telemetry, GPS tracking, and tele-ICU capabilities.",
        features: [
            "Retrofit existing vehicles",
            "Advanced Telemetry IoT",
            "Real-time GPS Tracking",
            "Tele-ICU Enabled"
        ],
        // Using placeholders or generating similar images later if needed. For now recycling available images or using placeholders
        image: "/images/smart-ambulance.png",
        icon: Ambulance,
        iconColor: "#B33A4A",
        badgeBg: "#FDE8EA",
        badgeText: "#842D36",
        buttonBg: "#B33A4A",
        buttonHover: "#9C3340",
        checkColor: "#CB4154",
        shadowColor: "rgba(203, 65, 84, 0.2)",
        gradient: "linear-gradient(135deg, #CB4154 0%, #B33A4A 100%)"
    },
    {
        id: "portable-ct",
        title: "Portable CT Scan",
        description: "A revolutionary hardware product in development. A compact, mobile CT scanner designed for ambulances to diagnose strokes and trauma en route to the hospital.",
        features: [
            "Compact & Mobile",
            "Stroke Diagnosis En Route",
            "Trauma Assessment",
            "Battery Operated"
        ],
        image: "/images/portable-ct.png", // Use generated image
        icon: Scan,
        iconColor: "#005C4B",
        badgeBg: "#E6F7F4",
        badgeText: "#004D3F",
        buttonBg: "#005C4B",
        buttonHover: "#004D3F",
        checkColor: "#006D5B",
        shadowColor: "rgba(0, 109, 91, 0.2)",
        gradient: "linear-gradient(135deg, #006D5B 0%, #005C4B 100%)"
    },
    {
        id: "ambanax-aggregator",
        title: "AmbAnaX Aggregator Service",
        description: "Our flagship consumer platform. An integrated emergency response network providing quick diagnosis inside the ambulance and rapid transport logistics.",
        features: [
            "Consumer Mobile App",
            "Aggregated Ambulance Fleet",
            "Hospital Integration",
            "Single Tap Emergency Response"
        ],
        image: "/images/aggregator-app.png", // Use generated image
        icon: Network,
        iconColor: "#D9A735",
        badgeBg: "#FEF9E7",
        badgeText: "#B8902D",
        buttonBg: "#D9A735",
        buttonHover: "#B8902D",
        checkColor: "#EDB83D",
        shadowColor: "rgba(237, 184, 61, 0.2)",
        gradient: "linear-gradient(135deg, #EDB83D 0%, #D9A735 100%)"
    },
    {
        id: "b2b-rnd",
        title: "B2B Healthcare R&D",
        description: "Custom healthcare development services. We partner with hospitals and medical firms to develop tailored software and hardware solutions as per their specific requirements.",
        features: [
            "Custom Medical Software",
            "Hardware Prototyping",
            "Hospital Management Systems",
            "Telemedicine Integration"
        ],
        image: "/images/r-and-d.png", // Use generated image
        icon: Activity,
        iconColor: "#3B82F6",
        badgeBg: "#EFF6FF",
        badgeText: "#1E40AF",
        buttonBg: "#3B82F6",
        buttonHover: "#2563EB",
        checkColor: "#60A5FA",
        shadowColor: "rgba(59, 130, 246, 0.2)",
        gradient: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)"
    },
]

export default function ProductsPage() {
    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState("General")

    const handleEnquire = (productName: string) => {
        setSelectedProduct(productName)
        setIsEnquiryOpen(true)
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">

                <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gray-900 text-white">
                    <div className="absolute inset-0 bg-gradient-mesh opacity-20 pointer-events-none" />
                    <Particles count={40} className="opacity-30" />
                    <GradientOrb color="medical" size="xl" blur="3xl" className="top-0 right-0 opacity-20" />
                    <GradientOrb color="emergency" size="lg" blur="3xl" className="bottom-0 left-0 opacity-20" />

                    <Container className="relative z-10">
                        <motion.div
                            className="text-center max-w-3xl mx-auto"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-white/10">
                                <Activity className="w-4 h-4" style={{ color: "#56C5B0" }} />
                                <span className="text-sm font-bold text-gray-200">Innovation & Service</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
                                Our Products & <br />
                                <GradientText variant="premium">Services</GradientText>
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
                                From converting legacy ambulances to smart units, to developing cutting-edge diagnostic hardware.
                            </p>
                        </motion.div>
                    </Container>
                </section>


                <section className="py-24 bg-gray-50/50">
                    <Container>
                        <div className="space-y-32">
                            {products.map((service, index) => {
                                const Icon = service.icon
                                const isEven = index % 2 === 0

                                return (
                                    <motion.div
                                        key={service.id}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.5 }}
                                        className={`flex flex-col lg:flex-row gap-16 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                                    >

                                        <div className="w-full lg:w-1/2">
                                            <div className="relative group">
                                                <div className="absolute inset-0 rounded-[2.5rem] opacity-10 transform rotate-3 group-hover:rotate-6 transition-transform duration-300" style={{ background: service.gradient }} />
                                                <div className="aspect-[4/3] relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-4 border-white">
                                                    <Image
                                                        src={service.image}
                                                        alt={service.title}
                                                        fill
                                                        className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                                    />

                                                    <div className={`absolute bottom-6 ${isEven ? 'right-6' : 'left-6'} w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center z-20`}>
                                                        <Icon className="w-8 h-8" style={{ color: service.iconColor }} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="w-full lg:w-1/2">
                                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-6 uppercase tracking-wide" style={{ backgroundColor: service.badgeBg, color: service.badgeText }}>
                                                {service.title}
                                            </div>

                                            <h2 className="text-4xl font-bold text-gray-900 mb-6">{service.title}</h2>
                                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                                {service.description}
                                            </p>

                                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
                                                <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                                                    {service.features.map((feature, fIndex) => (
                                                        <li key={fIndex} className="flex items-start gap-3">
                                                            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: service.checkColor }} />
                                                            <span className="text-gray-700 text-sm font-medium">{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="flex gap-4">
                                                <AnimatedButton
                                                    size="lg"
                                                    className="text-white shadow-lg transition-colors"
                                                    style={{ backgroundColor: service.buttonBg, boxShadow: `0 10px 15px -3px ${service.shadowColor}, 0 4px 6px -4px ${service.shadowColor}` }}
                                                    onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => e.currentTarget.style.backgroundColor = service.buttonHover}
                                                    onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => e.currentTarget.style.backgroundColor = service.buttonBg}
                                                    onClick={() => handleEnquire(service.title)}
                                                >
                                                    Enquire Now
                                                </AnimatedButton>
                                                {service.id !== 'b2b-rnd' && (
                                                    service.id === 'portable-ct' ? (
                                                        <AnimatedButton variant="ghost" size="lg" className="group opacity-50 cursor-not-allowed">
                                                            Coming Soon
                                                        </AnimatedButton>
                                                    ) : service.id === 'ambanax-aggregator' ? (
                                                        <Link href="https://ambanax.arujiihealthcaresolutions.com/" target="_blank" rel="noopener noreferrer" passHref>
                                                            <AnimatedButton variant="ghost" size="lg" className="group">
                                                                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                            </AnimatedButton>
                                                        </Link>
                                                    ) : (
                                                        <Link href={service.id === 'smart-ambulance' ? "/products/smart-ambulance" : "#"} passHref>
                                                            <AnimatedButton variant="ghost" size="lg" className="group">
                                                                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                            </AnimatedButton>
                                                        </Link>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </Container>
                </section>
            </main>
            <Footer />
            <EnquiryModal
                isOpen={isEnquiryOpen}
                onClose={() => setIsEnquiryOpen(false)}
                productTitle={selectedProduct}
            />
        </div >
    )
}
