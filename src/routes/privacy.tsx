import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion } from "motion/react";
import heroBg from "@/assets/process_sourcing.png";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Tex & Turnkey Interiors" },
      { name: "description", content: "Privacy Policy for Tex & Turnkey Interiors LLC" },
    ],
  }),
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-0">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[35vh] md:h-[45vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="Tex & Turnkey Interiors privacy policy"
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
              Privacy <span className="text-gold">Policy</span>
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
            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              At <strong className="text-white">Tex & Turnkey Interiors LLC</strong> ("we," "us," or "our"), based in Dubai, UAE, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">2. The Data We Collect</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-4">
              We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
            </p>
            <ul className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 list-disc pl-6 space-y-3">
              <li><strong className="text-white">Identity Data</strong> includes first name, last name, username or similar identifier, title, and company name.</li>
              <li><strong className="text-white">Contact Data</strong> includes billing address, delivery address, email address, and telephone numbers.</li>
              <li><strong className="text-white">Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, and other technology on the devices you use to access this website.</li>
              <li><strong className="text-white">Usage Data</strong> includes information about how you use our website, products, and services (e.g., project inquiries).</li>
            </ul>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">3. How We Use Your Personal Data</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
            </p>
            <ul className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 list-disc pl-6 space-y-3">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., providing design solutions or turnkey interior fit-outs).</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal or regulatory obligation in the UAE.</li>
            </ul>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">4. Data Security</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
            </p>

            <h2 className="text-white font-display text-2xl md:text-3xl font-bold mb-4">5. Contact Details</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              If you have any questions about this privacy policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-muted-foreground text-base md:text-lg leading-relaxed">
              <strong className="text-gold font-display text-xl block mb-2">Tex & Turnkey Interiors LLC</strong>
              Dubai, United Arab Emirates<br/>
              Email: <a href="mailto:privacy@texandturnkey.com" className="text-[#00e5ff] hover:underline transition-colors">privacy@texandturnkey.com</a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
