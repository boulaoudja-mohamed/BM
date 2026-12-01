"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, MessageCircle, MapPin, Phone, Copy, Check, Send } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";
import { StatusBadge } from "@/components/StatusIndicator";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "boulaoudjamohamed@gmail.com",
    href: "mailto:boulaoudjamohamed@gmail.com",
    description: "Primary contact method",
    color: "rgb(var(--primary))",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+213 675 247 393",
    href: "https://wa.me/213675247393",
    description: "Direct messaging",
    color: "#10B981",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "mohamed-boulaoudja",
    href: "https://www.linkedin.com/in/mohamed-boulaoudja-a74302185",
    description: "Professional network",
    color: "#0A66C2",
  },
  {
    icon: Github,
    title: "GitHub",
    value: "boulaoudja-mohamed",
    href: "https://github.com/boulaoudja-mohamed",
    description: "Code & repositories",
    color: "rgb(var(--foreground))",
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".contact-method-card"),
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      ctx.selector(".contact-form"),
      { x: 30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <GridBackground variant="hybrid" intensity="subtle" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Contact
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle mx-auto">
            Open to discussing infrastructure projects, security architectures, development contracts,
            and international opportunities. Response within 24 hours.
          </p>
        </div>

        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <ContactMethodCard
                key={index}
                method={method}
                index={index}
                copied={copied === method.title}
                onCopy={() => copyToClipboard(method.value, method.title)}
              />
            ))}

            {/* Location */}
            <Card className="contact-method-card glass-card border-[rgb(var(--border))] group hover:border-[rgb(var(--primary))]/50 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[rgb(var(--amber))]/10 flex items-center justify-center group-hover:bg-[rgb(var(--amber))]/20 transition-colors">
                    <MapPin className="w-5 h-5 text-[rgb(var(--amber))]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-sans font-semibold text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--primary))] transition-colors">
                      Location
                    </h4>
                    <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">Sétif, Algeria</p>
                    <p className="font-mono text-xs text-[rgb(var(--primary))] mt-1">
                      Available worldwide · Remote / Hybrid / On-site
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <StatusBadge status="online" label="OPEN TO RELOCATION" size="sm" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="contact-form glass-card border-[rgb(var(--border))] overflow-hidden">
            <CardHeader className="border-b border-[rgb(var(--border))]">
              <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">
                Send a Message
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="font-sans text-sm text-[rgb(var(--muted-foreground))] mb-1.5 block">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="Mohamed"
                      required
                      className="bg-[rgb(var(--secondary))] border-[rgb(var(--border))] text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted-foreground))] focus:border-[rgb(var(--primary))] focus:ring-[rgb(var(--primary))] transition-colors"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="font-sans text-sm text-[rgb(var(--muted-foreground))] mb-1.5 block">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Boulaoudja"
                      required
                      className="bg-[rgb(var(--secondary))] border-[rgb(var(--border))] text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted-foreground))] focus:border-[rgb(var(--primary))] focus:ring-[rgb(var(--primary))] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="font-sans text-sm text-[rgb(var(--muted-foreground))] mb-1.5 block">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    className="bg-[rgb(var(--secondary))] border-[rgb(var(--border))] text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted-foreground))] focus:border-[rgb(var(--primary))] focus:ring-[rgb(var(--primary))] transition-colors"
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="font-sans text-sm text-[rgb(var(--muted-foreground))] mb-1.5 block">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Infrastructure Project Inquiry"
                    required
                    className="bg-[rgb(var(--secondary))] border-[rgb(var(--border))] text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted-foreground))] focus:border-[rgb(var(--primary))] focus:ring-[rgb(var(--primary))] transition-colors"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-sans text-sm text-[rgb(var(--muted-foreground))] mb-1.5 block">
                    Message
                  </Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your project, requirements, timeline, and budget..."
                    required
                    className="w-full p-3 bg-[rgb(var(--secondary))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted-foreground))] resize-none focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))] focus:border-[rgb(var(--primary))] transition-colors font-sans"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full btn-primary gap-2"
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending" ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : formStatus === "success" ? (
                    <>
                      <Check className="w-4 h-4" />
                      Sent Successfully
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] text-center">
                  No spam. Your data is not stored or shared.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function ContactMethodCard({
  method,
  index,
  copied,
  onCopy,
}: {
  method: typeof contactMethods[0];
  index: number;
  copied: boolean;
  onCopy: () => void;
}) {
  const Icon = method.icon;

  return (
    <Card className="contact-method-card glass-card border-[rgb(var(--border))] group hover:border-[rgb(var(--primary))]/50 transition-colors">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform" style={{ backgroundColor: `${method.color}15` }}>
            <Icon className="w-5 h-5" style={{ color: method.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-sans font-semibold text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--primary))] transition-colors">
                {method.title}
              </h4>
              <button
                onClick={onCopy}
                className="p-1.5 rounded-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--secondary))] transition-colors opacity-0 group-hover:opacity-100"
                aria-label={`Copy ${method.title}`}
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[rgb(var(--emerald))]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">{method.description}</p>
            <a
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm mt-2 inline-block text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] transition-colors group-hover:translate-x-1"
              style={{ color: method.color }}
            >
              {method.value}
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default Contact;