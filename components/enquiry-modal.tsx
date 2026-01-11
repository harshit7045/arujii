"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { CheckCircle2, Loader2, ArrowRight, X } from "lucide-react"
import { sendPartnershipEmail } from "@/app/actions"

interface EnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    productTitle?: string;
}

export function EnquiryModal({ isOpen, onClose, productTitle = "General" }: EnquiryModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    async function handleSubmit(formData: FormData) {
        setIsSubmitting(true)
        formData.append("type", productTitle) // Using product title as type/context

        const result = await sendPartnershipEmail(formData)

        setIsSubmitting(false)
        if (result.success) {
            setIsSuccess(true)
        } else {
            alert("Something went wrong. Please try again later.")
        }
    }

    const resetForm = () => {
        setIsSuccess(false)
        onClose()
    }

    if (!isOpen) return null

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>

                    <div className="p-8 md:p-10">
                        {isSuccess ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h3>
                                <p className="text-gray-500 mb-8">
                                    Thank you for your interest in <strong>{productTitle}</strong>. We have sent a confirmation email to you. Our team will contact you shortly.
                                </p>
                                <button
                                    onClick={resetForm}
                                    className="text-brick-600 font-semibold hover:underline"
                                >
                                    Close Window
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enquire about {productTitle}</h3>
                                <p className="text-gray-500 mb-8">Fill in your details and our team will contact you shortly.</p>

                                <form className="space-y-6" action={handleSubmit}>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">Organization Name</label>
                                            <input name="orgName" type="text" required placeholder="Organization Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">Contact Person</label>
                                            <input name="contactPerson" type="text" required placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none transition-all" />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">Official Email</label>
                                            <input name="email" type="email" required placeholder="name@company.com" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                            <input name="phone" type="tel" required placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none transition-all" />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">City / Location</label>
                                            <input name="city" type="text" required placeholder="City" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">
                                                Requirement Scale
                                            </label>
                                            <select name="capacity" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none bg-white">
                                                <option value="">Select Scale</option>
                                                <option value="individual">Individual Unit</option>
                                                <option value="small_fleet">Small Fleet (1-5)</option>
                                                <option value="large_fleet">Large Fleet (5+)</option>
                                                <option value="custom">Custom Solution</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Message (Optional)</label>
                                        <textarea name="message" rows={3} placeholder="Tell us about your specific requirements..." className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brick-500/20 outline-none" />
                                    </div>

                                    <AnimatedButton
                                        size="lg"
                                        className="w-full text-lg font-bold flex items-center justify-center bg-brick-600 hover:bg-brick-700 text-white"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Submit Inquiry <ArrowRight className="w-5 h-5 ml-2" />
                                            </>
                                        )}
                                    </AnimatedButton>
                                </form>
                            </>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )
}
