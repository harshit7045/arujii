"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/ui/container"
import { GradientText } from "@/components/ui/gradient-text"
import { motion } from "framer-motion"
import Image from "next/image"
import { Video, HeartPulse, Navigation, Map, ShieldAlert, Clock, Stethoscope, ArrowRight } from "lucide-react"

export default function SmartAmbulancePage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="pt-32 pb-16 bg-blue-50/50">
                    <Container>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center max-w-4xl mx-auto"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-blue-700 font-medium text-sm mb-6">
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                                Product Overview
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                                The <GradientText variant="premium">Smart Ambulance</GradientText> Workflow
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                                How AmbAnaX connects the paramedic on the road to the specialist in the hospital, saving critical minutes during the golden hour.
                            </p>
                        </motion.div>
                    </Container>
                </section>

                {/* Content Block 1: The Mobile Node */}
                <section className="py-24 overflow-hidden">
                    <Container>
                        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 rounded-[3rem] transform -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white">
                                        <Image
                                            src="/images/smart-ambulance-tablet.png"
                                            alt="Smart Ambulance Terminal Interface"
                                            width={800}
                                            height={600}
                                            className="object-cover w-full h-auto"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="mb-4 text-blue-600 font-bold tracking-wider uppercase text-sm">The Mobile Node (Ambulance Side)</div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Simplifying the Paramedic&apos;s Workflow.</h2>
                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    We install a secure, touch-friendly terminal in every ambulance. It is designed for high-stress environments—large buttons, single-tap actions, and zero configuration.
                                </p>

                                <div className="space-y-6">
                                    <FeatureItem
                                        icon={Video}
                                        title="One-Tap Video Link"
                                        desc="Paramedics can instantly open a secure video line to the ER doctor with a single touch—no dialing, no logins."
                                    />
                                    <FeatureItem
                                        icon={HeartPulse}
                                        title="Live Vitals Sync"
                                        desc="Patient data (ECG, Pulse, BP) is captured and transmitted automatically, removing the need for manual radio reporting."
                                    />
                                    <FeatureItem
                                        icon={Navigation}
                                        title="Automated Navigation"
                                        desc="The system handles GPS broadcasting automatically, letting the driver focus purely on the road."
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </Container>
                </section>

                {/* Content Block 2: The ER Command Center */}
                <section className="py-24 bg-gray-50 overflow-hidden">
                    <Container>
                        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-[3rem] transform rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white">
                                        <Image
                                            src="/images/er-dashboard.png"
                                            alt="ER Command Center Dashboard"
                                            width={800}
                                            height={600}
                                            className="object-cover w-full h-auto"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="mb-4 text-indigo-600 font-bold tracking-wider uppercase text-sm">The Central Nervous System (Hospital Side)</div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Total Visibility for the Trauma Team.</h2>
                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    Your Emergency Room gets a dedicated &apos;Command Dashboard&apos; that displays every incoming ambulance on a single live map. It acts as an Air Traffic Control tower for your emergency department.
                                </p>

                                <div className="space-y-6">
                                    <FeatureItem
                                        icon={Map}
                                        title="Patient Pre-Registration"
                                        desc="See the patient's age, gender, and injury photos before they arrive, allowing you to prepare the OR and register the admission in advance."
                                    />
                                    <FeatureItem
                                        icon={ShieldAlert}
                                        title="Priority Triage"
                                        desc="The dashboard highlights critical cases (e.g., Cardiac Arrest, Stroke) in red, ensuring your senior specialists attend to the most urgent calls first."
                                    />
                                    <FeatureItem
                                        icon={Clock}
                                        title="Arrival Countdown"
                                        desc="Real-time ETA updates account for traffic, so your stretcher teams are waiting at the door exactly when needed."
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </Container>
                </section>

                {/* Content Block 3: The Tele-Triage Bridge */}
                <section className="py-24 overflow-hidden">
                    <Container>
                        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-teal-100 to-teal-50 rounded-[3rem] transform -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white">
                                        <Image
                                            src="/images/tele-triage.png"
                                            alt="Tele-Triage Video Call"
                                            width={800}
                                            height={600}
                                            className="object-cover w-full h-auto"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="mb-4 text-teal-600 font-bold tracking-wider uppercase text-sm">Virtual Presence Technology</div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">The Doctor is &quot;In&quot; the Ambulance.</h2>
                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    This is more than a phone call. It is a high-definition, encrypted medical consultation. The ER doctor can visually inspect wounds, guide paramedics through complex procedures (like intubation), and make life-saving decisions remotely.
                                </p>

                                <div className="space-y-6">
                                    <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-teal-100 p-3 rounded-full">
                                                <Stethoscope className="w-6 h-6 text-teal-700" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 mb-2">The Benefit</h4>
                                                <p className="text-gray-700">&quot;Treatment begins at the pick-up point, not the hospital door.&quot;</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </Container>
                </section>
            </main>
            <Footer />
        </div>
    )
}

function FeatureItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="bg-white shadow-md p-3 rounded-xl border border-gray-100 mt-1">
                <Icon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
                <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}
