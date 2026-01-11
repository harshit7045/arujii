"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/ui/container"
import { Card } from "@/components/ui/card"
import { GradientText } from "@/components/ui/gradient-text"
import { motion } from "framer-motion"
import { User, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"

const teamMembers = [
    {
        name: "Ghanashyam Malakar",
        role: "Director",
        bio: "Retired Director, Govt of Assam. Worked as Council Head in Bodoland. Served 30 years in Assam Government.",
        image: "/images/team/member-4.jpg",
        gradient: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
        linkedin: "#"
    },
    {
        name: "Dr. Chandana Malakar",
        role: "Chief Executive Officer",
        bio: "MBBS, Gauhati Medical College and Hospital. JR, Dept of General Medicine, AIIMS Guwahati. Ex District Head, RBSK NHM Assam.",
        image: "/images/team/c.jpeg",
        gradient: "linear-gradient(135deg, #CB4154 0%, #B33A4A 100%)",
        linkedin: "https://www.linkedin.com/in/dr-chandana-malakar-214ab835a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
    },
    {
        name: "Mr Hitesh Gupta",
        role: "Chief Technical Officer",
        bio: "PhD at IIT Delhi with Research on Thermal Modelling. MTech from IIT Roorkee. Developed Cryosurgery Models, Biopsy Tool Design, Patient focused Healthcare Technologies.",
        image: "/images/team/hi.jpg",
        gradient: "linear-gradient(135deg, #006D5B 0%, #005C4B 100%)",
        linkedin: "#"
    },
    {
        name: "Harshit Mishra",
        role: "Chief Product Engineer",
        bio: "Selected as one of top 60 inventors in overall India. Special jury award by IIT Gandhinagar. Filed 2 different patents. BTech IIIT Una.",
        image: "/images/team/h.jpg",
        gradient: "linear-gradient(135deg, #EDB83D 0%, #D9A735 100%)",
        linkedin: "https://www.linkedin.com/in/harshit7045/"
    }

]

export default function TeamPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">

                <section className="relative pt-32 pb-20 overflow-hidden bg-gray-50">
                    <Container>
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                                Meet the Minds <br />
                                <GradientText variant="premium">Behind Arujii</GradientText>
                            </h1>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                A diverse team of doctors, engineers, and operators united by a single mission: saving lives.
                            </p>
                        </motion.div>

                        {/* Top Member (Pyramid Peak) */}
                        <div className="flex justify-center mb-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                                className="w-full max-w-md"
                            >
                                <TeamCard member={teamMembers[0]} />
                            </motion.div>
                        </div>

                        {/* Bottom Members (Pyramid Base) */}
                        <div className="grid md:grid-cols-3 gap-8">
                            {teamMembers.slice(1).map((member, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                                >
                                    <TeamCard member={member} />
                                </motion.div>
                            ))}
                        </div>
                    </Container>
                </section>
            </main>
            <Footer />
        </div>
    )
}

function TeamCard({ member }: { member: any }) {
    return (
        <Card variant="elevated" padding="lg" className="relative group hover-lift h-full text-center">

            <div className="relative w-80 h-80 mx-auto mb-6 rounded-full overflow-hidden shadow-xl border-4 border-white transform group-hover:scale-105 transition-transform duration-300" style={{ background: member.gradient }}>
                {/* User to replace image src */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                    <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                            // Fallback logic could go here if needed, but styling allows just hiding
                            // For now we rely on the container background if image is transparent or missing
                        }}
                    />
                </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
            <div className="text-sm font-semibold text-emergency-600 mb-4 uppercase tracking-wider">{member.role}</div>

            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                {member.bio}
            </p>

            <div className="flex justify-center gap-4 opacity-60 group-hover:opacity-100 transition-opacity">
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
                    <Linkedin className="w-4 h-4 text-gray-700" />
                </a>
            </div>

            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ background: member.gradient }} />
        </Card>
    )
}
