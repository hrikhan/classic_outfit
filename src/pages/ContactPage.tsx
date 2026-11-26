import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle, Navigation } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import {
  BRAND_NAME,
  BRAND_LOCATION,
  BRAND_FULL_ADDRESS,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  BRAND_EMAIL,
} from "@/constants";
import { createWhatsAppInquiryUrl } from "@/utils/whatsapp";

export const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Product Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const fullText = `Name: ${name || "Customer"}\nPhone: ${phone || "N/A"}\nTopic: ${subject}\nMessage: ${message}`;
    const url = createWhatsAppInquiryUrl(fullText);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const breadcrumbs = [
    { label: "Contact Us" },
  ];

  return (
    <div className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbs} />

        <div className="mt-4 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3.5 py-1.5 rounded-full">
            We Are Here For You
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-primary mt-3">
            Contact & Store Location
          </h1>
          <p className="text-sm sm:text-base text-brand-muted mt-2 max-w-xl">
            Have questions about a Three Piece size, custom fabric availability, or delivery in Tangail? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Left Contact Information (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-surface rounded-3xl p-6 sm:p-8 border border-gray-100 space-y-6">
              <h3 className="font-serif text-xl font-bold text-gray-900">
                {BRAND_NAME} Storefront
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-gray-200 flex items-center justify-center text-brand-accent shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Showroom Address:</strong>
                    <p className="text-brand-muted mt-0.5">{BRAND_FULL_ADDRESS}</p>
                    <p className="text-[11px] text-brand-accent font-semibold mt-1">
                      {BRAND_LOCATION}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-gray-200 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block">WhatsApp Orders & Hotline:</strong>
                    <a
                      href={BRAND_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-bold hover:underline block mt-0.5"
                    >
                      {BRAND_PHONE_DISPLAY}
                    </a>
                    <span className="text-[11px] text-gray-400">Available 24/7 for order notes</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-gray-200 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Phone Support:</strong>
                    <a
                      href="tel:8801779799197"
                      className="text-gray-800 font-semibold hover:text-brand-accent block mt-0.5"
                    >
                      {BRAND_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-gray-200 flex items-center justify-center text-purple-600 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Official Email:</strong>
                    <a
                      href={`mailto:${BRAND_EMAIL}`}
                      className="text-gray-800 hover:text-brand-accent transition-colors block mt-0.5 break-all"
                    >
                      {BRAND_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-gray-200 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Opening Hours:</strong>
                    <p className="text-brand-muted mt-0.5">
                      Saturday – Thursday: 9:00 AM – 10:00 PM <br />
                      Friday: 2:30 PM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Nagurpur+Tangail+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 py-3 px-4 rounded-xl font-semibold text-xs transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-brand-accent" />
                  <span>Navigate in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Direct WhatsApp Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Send Us a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted mb-6">
                Fill out the quick form below and tap submit. It will instantly connect with our WhatsApp team for an immediate reply!
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-semibold">WhatsApp chat opened!</p>
                    <p className="text-emerald-600">Our support agent will respond shortly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sharmin Rahman"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent bg-brand-surface/40 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 017XXXXXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent bg-brand-surface/40 min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Topic of Inquiry
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent bg-brand-surface/40 min-h-[44px]"
                  >
                    <option value="Three Piece Order Inquiry">Three Piece Order Inquiry</option>
                    <option value="Saree & Jamdani Sizing/Details">Saree & Jamdani Sizing/Details</option>
                    <option value="Men's Lungi & Shirts">Men's Lungi & Shirts</option>
                    <option value="Delivery in Tangail or Nationwide">Delivery in Tangail or Nationwide</option>
                    <option value="Wholesale / Bulk Orders">Wholesale / Bulk Orders</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Your Message / Outfit Request
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what product you are interested in, size needed, or delivery question..."
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent bg-brand-surface/40"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Send Message via WhatsApp</span>
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
