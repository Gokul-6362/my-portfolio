// src/components/ContactSection.js
import { FiMail, FiLinkedin, FiMapPin } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#0d0f17] text-white py-0 px-6 scroll-mt-24">
      {/* Badge */}
      <div className="text-center mb-8">
        <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm">
          Let's Connect
        </p>
      </div>

      {/* Heading */}
      <h1 className="text-center text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400
                     text-transparent bg-clip-text leading-tight max-w-3xl mx-auto">
        Ready to build<br />something amazing?
      </h1>

      <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6 mb-12">
        Let's discuss how my industrial communication, backend and dashboard expertise can accelerate your next project.
      </p>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <ContactCard
          icon={<FiMail size={28} />}
          title="Email"
          subtitle="Send Email"
          description="Prefer email? Drop me a message with project details or timelines and I’ll reply quickly."
          actionText="Send Email"
          actionHref="mailto:gokulravi925@gmail.com"
        />

        <ContactCard
          icon={<FiLinkedin size={28} />}
          title="LinkedIn"
          subtitle="Connect on LinkedIn"
          description="Prefer to connect professionally? Find me on LinkedIn to see my network and recommendations."
          actionText="View LinkedIn"
          actionHref="https://www.linkedin.com/in/yourprofile"
        />

        <ContactCard
          icon={<FiMapPin size={28} />}
          title="Location"
          subtitle="Bengaluru, India"
          description="Based in Bengaluru — available for remote work and on-site visits for local projects."
          actionText="View on Map"
          actionHref="https://www.google.com/maps"
        />
      </div>

      {/* Optional short footer CTA above footer area */}
      <div className="max-w-7xl mx-auto mt-12 text-center">
        <p className="text-gray-400">
          Prefer a quick call? Mention a few preferred times in your message and I’ll schedule a demo or discussion.
        </p>
      </div>
    </section>
  );
}

/* Contact card component */
function ContactCard({ icon, title, subtitle, description, actionText, actionHref }) {
  return (
    <div className="bg-[#141824] border border-gray-800 rounded-2xl p-8 shadow-xl flex flex-col justify-between">
      <div>
        <div className="w-12 h-12 rounded-lg bg-[#212633] flex items-center justify-center text-blue-300 mb-4">
          {icon}
        </div>

        <h3 className="text-2xl font-semibold mb-1">{title}</h3>
        <p className="text-blue-300 mb-3">{subtitle}</p>

        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>

      <div className="mt-6">
        <a
          href={actionHref}
          target="_blank"
          rel="noreferrer"
          className="inline-block px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium shadow-lg hover:opacity-95 transition"
        >
          {actionText}
        </a>
      </div>
    </div>
  );
}
