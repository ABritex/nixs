import { Suspense, lazy } from "react";
import HeroSection from "./hero-section";
import MorphShape from "./morph-shape";
import Cursor from "./cursor";
import SmoothScroll from "./smooth-scroll";
import { Header, Preloader } from "#/components/layout/site-chrome";

const WorkSection = lazy(() => import("./work"));
const GraphicsSection = lazy(() => import("./graphics"));
const ServicesSection = lazy(() => import("./services"));
const ArticlesSection = lazy(() => import("./articles"));
const ContactSection = lazy(() => import("./contact"));

const Gap = () => <div className="min-h-svh" />;

export default function Hero() {
    return (
        <div className="font-sans overflow-x-clip relative bg-paper text-ink [--m:clamp(18px,3.2vw,48px)] [--gap:clamp(14px,2vw,30px)]">
            <SmoothScroll />
            <Preloader />
            <Header />
            <Cursor />
            <MorphShape />

            <main className="relative z-10">
                <HeroSection />
                <Suspense fallback={<Gap />}>
                    <WorkSection />
                </Suspense>
                <Suspense fallback={<Gap />}>
                    <GraphicsSection />
                </Suspense>
                <Suspense fallback={<Gap />}>
                    <ServicesSection />
                </Suspense>
                <Suspense fallback={<Gap />}>
                    <ArticlesSection />
                </Suspense>
                <Suspense fallback={<Gap />}>
                    <ContactSection />
                </Suspense>
            </main>
        </div>
    );
}
