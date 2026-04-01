"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";

// Mock content components for demonstration
function AccueilContent() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
        Propulsez votre <span className="text-[#E2725B]">Marque</span>
      </h1>
      <p className="max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed">
        JUYO est votre agence de communication et marketing digital 360°.
        Nous créons des expériences digitales immersives et performantes.
      </p>
    </div>
  );
}

function DevContent() {
  return (
    <div className="max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Développement Web</h2>
      <p className="text-lg text-slate-600">
        Des sites vitrines élégants aux applications web complexes, nous
        maîtrisons les technologies modernes (Next.js, React) pour un résultat
        rapide, sécurisé et SEO-friendly.
      </p>
    </div>
  );
}

function MarketingContent() {
  return (
    <div className="max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Marketing Digital</h2>
      <p className="text-lg text-slate-600">
        Stratégies de contenu, SEO, campagnes d'influence et gestion des réseaux
        sociaux. Nous donnons une voix forte à votre entreprise sur le web.
      </p>
    </div>
  );
}

function AdsContent() {
  return (
    <div className="max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Publicité (Ads)</h2>
      <p className="text-lg text-slate-600">
        Google Ads, Meta Ads, TikTok Ads. Nous optimisons votre ROI grâce à des
        campagnes ciblées et des visuels impactants.
      </p>
    </div>
  );
}

function RealisationContent() {
  return (
    <div className="max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Nos Réalisations</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-32 bg-slate-200 rounded-lg mb-4"></div>
            <h3 className="font-semibold text-slate-800">Projet {i}</h3>
            <p className="text-sm text-slate-500 mt-1">E-commerce & Branding</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="max-w-md w-full mx-auto bg-white/70 backdrop-blur-md p-8 rounded-3xl border border-white/50 shadow-xl">
      <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Contactez-nous</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nom</label>
          <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#E2725B]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input type="email" className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#E2725B]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
          <textarea rows={4} className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#E2725B]"></textarea>
        </div>
        <button type="button" className="w-full bg-[#E2725B] text-white font-semibold py-3 rounded-xl hover:bg-[#c95d47] transition-colors">
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("Accueil");

  const renderContent = () => {
    switch (activeTab) {
      case "Accueil":
        return <AccueilContent />;
      case "Dev":
        return <DevContent />;
      case "Marketing":
        return <MarketingContent />;
      case "Ads":
        return <AdsContent />;
      case "Réalisation":
        return <RealisationContent />;
      case "Contact":
        return <ContactContent />;
      default:
        return <AccueilContent />;
    }
  };

  return (
    <>
      {/* Header handles navigation and updates the active tab state */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-6 lg:px-12 relative overflow-hidden">

        {/* Decorative Background Blob (Optional, adds to ambient feel) */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#E2725B]/5 rounded-full blur-3xl pointer-events-none -z-10 mix-blend-multiply"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-sky-200/20 rounded-full blur-3xl pointer-events-none -z-10 mix-blend-multiply"></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.4,
              ease: "easeOut"
            }}
            className="w-full flex justify-center items-center z-10"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  );
}
