"use client"

import * as React from "react"
import { Container } from "@/components/ui/container"
import { Card } from "@/components/ui/card"
import { GradientText } from "@/components/ui/gradient-text"
import { motion } from "framer-motion"
import { Timer, Activity, ShieldCheck, Heart } from "lucide-react"
import Image from "next/image"

const features = [
    {
        icon: Activity,
        title: "Technology First Approach",
        description: "We believe that software and hardware must work in perfect sync. Our platforms are built to handle real-time medical data with zero latency.",
        gradient: "from-brick-500 to-brick-600"
    },
    {
        icon: Heart,
        title: "Patient-Centric Design",
        description: "Every product we build starts with the patient's survival needs. We don't just optimize logistics; we optimize clinical outcomes.",
        gradient: "from-teal-500 to-teal-600"
    }
]

export function Vision() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-6"
                            whileHover={{ scale: 1.05 }}
                        >
                            <ShieldCheck className="w-4 h-4" style={{ color: "#B33A4A" }} />
                            <span className="font-semibold text-sm" style={{ color: "#B33A4A" }}>Reliability & Innovation</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            Our Vision: <br />
                            <GradientText variant="emergency">
                                Saving Lives Through Innovation
                            </GradientText>
                        </h2>

                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            Arujii Healthcare aims to bridge the gap between initial emergency response and hospital admission. <strong>We envision a world where critical care begins the moment help is summoned.</strong>
                        </p>

                        <div className="space-y-4">
                            {features.map((feature, index) => {
                                const IconComponent = feature.icon
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                    >
                                        <Card variant="glass" padding="lg" className="group hover-lift">
                                            <div className="flex items-start gap-4">
                                                <div
                                                    className="p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-200 relative z-10"
                                                    style={feature.gradient.includes('brick')
                                                        ? { background: 'linear-gradient(135deg, #CB4154 0%, #B33A4A 100%)' }
                                                        : { background: 'linear-gradient(135deg, #006D5B 0%, #005C4B 100%)' }
                                                    }
                                                >
                                                    <IconComponent className="w-6 h-6 text-white" strokeWidth={2} />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group">
                            <Image
                                src="/images/arujii-vision.png"
                                alt="Future of Healthcare"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: 0.2 }}
                                    className="glass-dark p-6 rounded-2xl"
                                >
                                    <div className="text-2xl font-bold text-white mb-2">Integrated Solutions</div>
                                    <p className="text-white/90">From hardware sensors to cloud platforms, we build the full ecosystem.</p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    )
}
