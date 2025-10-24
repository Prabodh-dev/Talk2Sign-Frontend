import React, { useState } from "react";
import Header from "./components/Header";
import TranslatorForm, { ResultPanel } from "./components/TranslatorForm";
import AuthModal from "./components/AuthModal";
import { getCurrentUser } from "./services/api";

// Landing sections
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Steps from "./components/landing/Steps";
import Showcase from "./components/landing/Showcase";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";

export default function App() {
  const [data, setData] = useState(null);
  const [user, setUser] = useState(getCurrentUser());
  const [authOpen, setAuthOpen] = useState(false);

  function scrollToApp() {
    document
      .querySelector("#app")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100">
      <Header
        user={user}
        onLoginClick={() => setAuthOpen(true)}
        onLoggedOut={() => {
          setUser(null);
          setData(null);
        }}
      />

      {/* Landing */}
      <Hero onGetStarted={scrollToApp} />
      <div id="features">
        <Features />
      </div>
      <div id="how">
        <Steps />
      </div>
      <Showcase />
      <FAQ />

      {/* App */}
      <main id="app" className="mx-auto max-w-4xl px-4 py-12 space-y-6">
        <section className="card">
          <h2 className="text-2xl font-semibold mb-2">Try the Translator</h2>
          <p className="text-base-600">
            Login or create an account to translate sentences into ISL videos.
          </p>
        </section>

        <TranslatorForm
          onResult={setData}
          isAuthed={!!user}
          onRequireAuth={() => setAuthOpen(true)}
        />
        <ResultPanel data={data} />
      </main>

      <Footer />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuth={(u) => {
          setUser(u);
          setAuthOpen(false);
        }}
      />
    </div>
  );
}
