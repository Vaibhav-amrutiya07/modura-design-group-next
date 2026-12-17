import { getPublicList } from "@/lib/public-data";
import type { ServiceCategory, ServiceItem, SoftwareItem, PortfolioCategory } from "@/components/Header";
import type { FooterService } from "@/components/Footer";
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


export default async function RootLayout({
    children,
}: { children: React.ReactNode }) {
    const safeList = async <T,>(endpoint: string, body: Record<string, unknown> = {}) =>
        getPublicList<T>(endpoint, body).catch(error => { console.error(error); return []; });
    const [serviceCategories, softwareLinks, portfolioLinks, allServices] = await Promise.all([
        safeList<ServiceCategory>("categories"),
        safeList<SoftwareItem>("softwareExpertise", { slug: "" }),
        safeList<PortfolioCategory>("portfoliocategories", { type: "" }),
        safeList<FooterService>("services", { category: "" }),
    ]);
    const servicesByCategory = Object.fromEntries(await Promise.all(
        serviceCategories.map(async category => [
            category.slug, await safeList<ServiceItem>("services", { category: category.slug }),
        ] as const)
    ));
    const footerServices = [...allServices].sort((a,b) => b.id-a.id).slice(0,6);


    return (

        <div
            className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased flex flex-col`}
        >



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

                    <Header serviceCategories={serviceCategories} servicesByCategory={servicesByCategory} portfolioLinks={portfolioLinks} softwareLinks={softwareLinks} />

                    {children}

                    <InquiryDrawer />

                    <Footer services={footerServices} />

                    {/* <WhatsAppFloat /> */}

                </ModuraPageLoader>

            </div>

    );
}