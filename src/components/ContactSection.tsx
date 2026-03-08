import { useState } from "react";
import { ChevronUp } from "lucide-react";

const WEB3FORMS_KEY = "ae12e70d-6960-4648-b2e9-a6729fcd25b2";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch {
      // silent fail
    } finally {
      setSending(false);
    }
  };

  const inputClass = (field: string) =>
    `bg-input border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300 cursor-text hover:border-primary/30 hover:bg-primary/[0.02] ${
      focused === field ? 'border-primary/50 shadow-[0_0_15px_hsl(183_100%_50%/0.08)]' : 'border-border'
    }`;

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center py-16 px-4 cursor-mail scroll-mt-16">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-primary neon-glow mb-4 uppercase tracking-[0.2em]">
        Contact
      </h2>
      <p className="text-center text-muted-foreground text-sm mb-14">Let's connect</p>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col justify-center gap-4 md:pt-8">
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
            Got a cool project?
          </p>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Let's make something awesome together. Whether it's a collaboration, an opportunity, or just a chat about tech—I'm all ears.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            required type="text" placeholder="Name"
            className={inputClass('name')}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
          />
          <input
            required type="email" placeholder="Email"
            className={inputClass('email')}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
          />
          <textarea
            required placeholder="Message" rows={4}
            className={`${inputClass('message')} resize-none`}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
          />
          <button
            type="submit"
            disabled={sending}
            className="px-5 py-3 rounded-lg bg-primary/10 border border-primary/30 text-primary font-medium text-sm hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_25px_hsl(183_100%_50%/0.15)] transition-all duration-300 neon-glow-box disabled:opacity-50"
            style={{ cursor: 'pointer' }}
          >
            {submitted ? "✓ Message Sent" : sending ? "Sending..." : "Let's Build"}
          </button>
        </form>
      </div>

      <div className="flex justify-center mt-12 cursor-s-resize">
        <a
          href="#home"
          className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 animate-bounce-down"
          aria-label="Back to top"
        >
          <ChevronUp size={18} />
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
