import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter, Mail } from "lucide-react"
import { Container } from "@/components/ui/container"

export function Footer() {
    return (
        <footer className="bg-neutral-800 text-neutral-300 pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <span className="text-2xl font-bold ml-2">
                                <span className="text-[#CB4154]">Arujii</span>
                                <span className="text-white"> Healthcare</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6 text-neutral-400">
                            Innovating Emergency Healthcare Infrastructure.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>


                    <div>
                        <h3 className="text-white font-semibold mb-6">Products</h3>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/products" className="hover:text-primary transition-colors">
                                    Smart Ambulances
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-primary transition-colors">
                                    Portable CT Scan
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-primary transition-colors">
                                    AmbAnaX Aggregator
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-primary transition-colors">
                                    Healthcare R&D
                                </Link>
                            </li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/team" className="hover:text-primary transition-colors">
                                    Team
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition-colors">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact</h3>
                        <div className="space-y-4">
                            <a
                                href="mailto:contact@ambanax.com"
                                className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                contact@ambanax.com
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-neutral-700 pt-8 text-center text-sm text-neutral-500">
                    <p>&copy; {new Date().getFullYear()} Arujii Healthcare Solutions Private Limited. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    )
}
