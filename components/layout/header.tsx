"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Phone } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"
import { Container } from "@/components/ui/container"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"

const navigation = [
    { name: "Home", href: "/" },
    { name: "Products & Services", href: "/products" },
    { name: "Team", href: "/team" },
]

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)
    const pathname = usePathname()

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-200 overflow-visible",
                    isScrolled
                        ? "py-2 shadow-lg"
                        : "py-3 bg-white lg:bg-white/95 backdrop-blur-sm"
                )}
                style={isScrolled ? {
                    background: 'rgba(255, 255, 255, 1)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
                } : {}}
            >
                <Container className="flex items-center justify-between">

                    <Link href="/" className="flex items-center gap-3 z-50 group">
                        <span className="text-2xl font-bold tracking-tight ml-2">
                            <span className="text-[#CB4154]">Arujii</span>
                            <span className="text-gray-800"> Healthcare</span>
                        </span>
                    </Link>


                    <nav className="hidden lg:flex items-center gap-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200",
                                        isActive
                                            ? "text-emergency-600"
                                            : "text-gray-700 hover:text-emergency-600"
                                    )}
                                >
                                    {item.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-emergency"
                                            transition={{ type: "spring", stiffness: 500, damping: 35 }}
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>


                    <div className="hidden lg:flex items-center gap-4">
                        <a href="mailto:contact@ambanax.com">
                            <AnimatedButton size="default" variant="glow">
                                Contact Us
                            </AnimatedButton>
                        </a>
                    </div>


                    <button
                        className="lg:hidden z-50 p-2 text-gray-700 hover:text-emergency-600 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                </Container>

            </header>


            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] lg:hidden"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 35, stiffness: 400 }}
                            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm glass-dark z-[70] shadow-2xl flex flex-col p-8 pt-24"
                        >
                            <nav className="flex flex-col gap-2">
                                {navigation.map((item) => {
                                    const isActive = pathname === item.href
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={cn(
                                                "px-4 py-3 text-lg font-semibold rounded-xl transition-all",
                                                isActive
                                                    ? "bg-gradient-emergency text-white shadow-lg"
                                                    : "text-white hover:bg-white/10"
                                            )}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    )
                                })}
                            </nav>

                            <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                                <a href="mailto:contact@ambanax.com" className="w-full">
                                    <AnimatedButton className="w-full" size="lg" variant="glow">
                                        Contact Us
                                    </AnimatedButton>
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
