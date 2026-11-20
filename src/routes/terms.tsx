import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion } from "motion/react";
import heroBg from "@/assets/process_fabrication.png";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Tex & Turnkey Interiors" },
      { name: "description", content: "Terms and Conditions for Tex & Turnkey Interiors LLC" },
    ],
  }),
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-0">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[35vh] md:h-[45vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="Tex & Turnkey Interiors terms and conditions"
              className="w-full h-full object-cover filter brightness-[0.70] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-black/60 z-[1]" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10 px-6 mt-16">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-4xl md:text-5xl text-white leading-[0.95] mb-6"
            >
              Terms & <span className="text-gold">Conditions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto"
            >
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-28 px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">1. Agreement to Terms</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and <strong className="text-white">Tex & Turnkey Interiors LLC</strong> ("Company", "we", "us", or "our"), concerning your access to and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">2. Intellectual Property Rights</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">3. Project Inquiries & Quotations</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              Information provided on our website regarding our turnkey solutions, automated joinery, design services, and smart home technology is for general informational purposes. Any quotations or cost estimations provided through website contact forms are preliminary and subject to detailed spatial architectural review and final contractual agreements.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">4. Governing Law</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              These Terms shall be governed by and defined following the laws of the United Arab Emirates. Tex & Turnkey Interiors LLC and yourself irrevocably consent that the courts of Dubai shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">5. Modifications</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              We reserve the right, in our sole discretion, to make changes or modifications to these Terms and Conditions at any time and for any reason. We will alert you about any changes by updating the "Last Updated" date of these Terms and Conditions, and you waive any right to receive specific notice of each such change.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
