import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import {
  BRAND_NAME,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  BRAND_EMAIL,
  BRAND_LOCATION,
} from "@/constants";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#111111] text-white pt-10 sm:pt-12 pb-24 lg:pb-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3.5">
            <BrandLogo size="md" inverted={true} />
            <div className="space-y-2 text-xs text-neutral-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-accent-soft shrink-0 mt-0.5" />
                <span>{t("tangailStoreLocation")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent-soft shrink-0" />
                <a href="tel:8801779799197" className="hover:text-white">
                  {BRAND_PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-accent-soft shrink-0" />
                <a href={`mailto:${BRAND_EMAIL}`} className="hover:text-white break-all">
                  {BRAND_EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
              {t("ladiesCollection")}
            </h3>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <Link to="/category/three-piece" className="hover:text-white">
                  {t("threePiece")}
                </Link>
              </li>
              <li>
                <Link to="/category/salwar-kameez" className="hover:text-white">
                  {t("salwarKameez")}
                </Link>
              </li>
              <li>
                <Link to="/category/kurti" className="hover:text-white">
                  {t("kurti")}
                </Link>
              </li>
              <li>
                <Link to="/category/saree" className="hover:text-white">
                  {t("saree")}
                </Link>
              </li>
              <li>
                <Link to="/category/one-piece" className="hover:text-white">
                  {t("onePiece")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
              {t("mensCollection")} & Links
            </h3>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <Link to="/category/lungi" className="hover:text-white">
                  {t("lungi")}
                </Link>
              </li>
              <li>
                <Link to="/category/shirt" className="hover:text-white">
                  {t("shirt")}
                </Link>
              </li>
              <li>
                <Link to="/category/formal-pant" className="hover:text-white">
                  {t("formalPant")}
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-white">
                  {t("trackOrder")}
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  {t("login")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  {t("aboutUs")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              {t("openingHours")}
            </h3>
            <div className="text-xs text-neutral-300 space-y-1">
              <p>{t("satThuHours")}</p>
              <p>{t("friHours")}</p>
              <p className="text-emerald-400 pt-1">{t("online247")}</p>
            </div>

            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-2.5 px-4 rounded-xl font-semibold text-xs transition-colors min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{t("whatsappOrder")}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} — {BRAND_LOCATION}. {t("allRightsReserved")}
          </p>
        </div>
      </div>
    </footer>
  );
};
