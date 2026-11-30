import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

import Topbar from '../../components/Topbar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import InquiryDrawer from '../../components/InquiryDrawer';
import ModuraPageLoader from '../../components/ModuraPageLoader';
import WhatsAppFloat from '@/components/WhatsAppFloat';


const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});


const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});


export const metadata: Metadata = {
    title: 'Modura Design Group',
    description: 'Modura Design Group',
};


export default function RootLayout({
    children,
}: LayoutProps<'/'>) {

    return (

        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >

            <body className="flex min-h-full flex-col">

                <Script
                    async
                    src="https://www.googletagmanager.com/gtm.js?id=GTM-WLBF9CGK"
                    strategy="afterInteractive"
                />

                <Script id="gtm-data-layer" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                    `}
                </Script>

                <ModuraPageLoader>

                    <Topbar />

                    <Header />

                    {children}

                    <InquiryDrawer />

                    <Footer />

                    {/* <WhatsAppFloat /> */}

                </ModuraPageLoader>

            </body>

        </html>

    );
}