// src/pages/LandingPage.tsx
import { useNavigate } from "react-router-dom";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/clerk-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      <div className="landing-root">
        {/* ========== HERO ========== */}
        <section className="bg-white pt-28 pb-20">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <div className="inline-flex items-center h-[38px] px-4 border border-gray-200 bg-gray-50 text-gray-600 text-[11px] tracking-[0.22em] uppercase font-medium mb-8">
              🔥 SaaS Starter Kit
            </div>

            <h1 className="text-[clamp(48px,8vw,96px)] leading-[0.94] font-[650] tracking-[-0.055em] text-gray-900 uppercase">
              Build Your SaaS
              <br />
              <span className="relative inline-block text-blue-600 after:absolute after:left-0 after:bottom-[-0.15em] after:w-full after:h-[0.12em] after:bg-blue-600">
                🚀🔥
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
              A short, compelling description of what your product does.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <SignedOut>
                <SignUpButton mode="modal">
                  <button className="px-10 py-4 text-base font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Get started free
                  </button>
                </SignUpButton>
                <p className="text-sm text-gray-500">No credit card required</p>
              </SignedOut>
              <SignedIn>
                <button
                  onClick={() => navigate("/app")}
                  className="px-10 py-4 text-base font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-lg"
                >
                  Go to Dashboard
                </button>
              </SignedIn>
            </div>
          </div>
        </section>

        {/* ========== VALUE PROPS / FEATURES ========== */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-center text-4xl font-bold text-gray-900 mb-16">
              Key Features
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Feature 1",
                  body: "Describe the first major benefit of your product.",
                },
                {
                  title: "Feature 2",
                  body: "Explain how this solves a specific problem.",
                },
                {
                  title: "Feature 3",
                  body: "Highlight a third differentiator or outcome.",
                },
              ].map((prop) => (
                <div
                  key={prop.title}
                  className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {prop.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{prop.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== HOW IT WORKS (or second section) ========== */}
        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-center text-4xl font-bold text-gray-900 mb-16">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Step 1",
                  body: "Explain the first action a user takes.",
                },
                {
                  title: "Step 2",
                  body: "Describe the core process or transformation.",
                },
                {
                  title: "Step 3",
                  body: "Show the final result that provides value.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-center text-4xl font-bold text-gray-900 mb-16">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  q: "What is the pricing?",
                  a: "Pricing details go here. Consider a free tier or trial.",
                },
                {
                  q: "When will it be available?",
                  a: "Provide a timeline or mention early access.",
                },
                {
                  q: "What makes this different?",
                  a: "Explain your unique value proposition.",
                },
                {
                  q: "Is my data secure?",
                  a: "Describe your security and privacy practices.",
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 border border-gray-200 rounded-lg"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FINAL CTA ========== */}
        <section className="bg-white py-20 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Ready to ignite? 🔥
            </h2>
            <p className="text-lg text-gray-500 mb-10">Join now — no commitment required.</p>
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="px-12 py-4 text-lg font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-xl shadow-blue-200">
                  Get Started Now
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <button
                onClick={() => navigate("/app")}
                className="px-12 py-4 text-lg font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-xl shadow-blue-200"
              >
                Open Dashboard
              </button>
            </SignedIn>
          </div>
        </section>
      </div>
    </>
  );
}