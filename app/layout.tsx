import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Arujii Healthcare Solutions",
    description: "Innovating Emergency Healthcare Infrastructure.",
    icons: {
        icon: "/images/android-chrome-192x192.png",
        apple: "/images/android-chrome-192x192.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} antialiased font-sans`}
            >
                {children}
            </body>
        </html>
    );
}
