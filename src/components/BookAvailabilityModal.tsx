import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, BookOpen, Calendar, ExternalLink, Info, Clock } from "lucide-react";
import {
  CatalogBook,
  BookFormatConfig,
  getBookStatusLabel,
  hasActiveFormatLink,
  COLLECTION_MIND_UNIVERSE,
} from "../data/catalog";

interface BookAvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  books: CatalogBook[];
  mode: "single" | "collection";
  language: "es" | "en";
}

const MARKET_LABELS = {
  es: {
    es: "Amazon España",
    com: "Amazon EE. UU.",
    mx: "Amazon México",
  },
  en: {
    es: "Amazon Spain",
    com: "Amazon US",
    mx: "Amazon Mexico",
  },
};

const statusTextColor = (status: BookFormatConfig["status"]) => {
  switch (status) {
    case "available":
      return "text-emerald-300";
    case "preorder":
      return "text-amber-300";
    case "unavailable":
      return "text-neutral-400";
    case "upcoming":
    default:
      return "text-cyan-300";
  }
};

export const BookAvailabilityModal: React.FC<BookAvailabilityModalProps> = ({
  isOpen,
  onClose,
  books,
  mode,
  language,
}) => {
  const singleBook = mode === "single" ? books[0] : null;
  const heading =
    mode === "collection"
      ? language === "es"
        ? "Preventa y lanzamientos · El universo de la mente"
        : "Pre-orders & releases · El universo de la mente"
      : singleBook
      ? language === "es"
        ? singleBook.title
        : singleBook.titleEn
      : "";

  const subtitle =
    mode === "collection"
      ? COLLECTION_MIND_UNIVERSE.sublineEs && language === "es"
        ? "Disponibilidad real por título y formato"
        : "Verified availability by title and format"
      : language === "es"
      ? "Formatos, fechas previstas y disponibilidad en Amazon"
      : "Formats, expected dates, and Amazon availability";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[2rem] border border-cyan-500/25 bg-[#0a1220] p-6 sm:p-9 shadow-[0_28px_80px_rgba(0,0,0,0.8)]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 text-neutral-300 hover:bg-white/15 hover:text-white transition-colors"
              aria-label={language === "es" ? "Cerrar" : "Close"}
            >
              <X size={20} />
            </button>

            <div className="pr-10 mb-7 border-b border-white/10 pb-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-amber-300 font-semibold mb-2">
                {language === "es" ? "Ediciones oficiales · Miguel Morales Moshiashvili" : "Official editions · Miguel Morales Moshiashvili"}
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                {heading}
              </h3>
              <p className="text-sm text-neutral-300 mt-2">{subtitle}</p>
            </div>

            <div className="space-y-6">
              {books.map((book) => {
                const displayTitle = language === "es" ? book.title : book.titleEn;
                const displayQuote = language === "es" ? book.promoQuoteEs : book.promoQuoteEn;
                const editorialNote = language === "es" ? book.editorialNoteEs : book.editorialNoteEn;
                const anyActive = book.formats.some(hasActiveFormatLink);

                return (
                  <div
                    key={book.id}
                    className="rounded-2xl border border-white/10 bg-[#0d182b]/85 p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="w-24 sm:w-28 aspect-[1/1.5] shrink-0 mx-auto sm:mx-0 overflow-hidden rounded-md shadow-lg bg-[#0a101b]">
                        <img
                          src={language === "es" ? book.coverUrl : book.coverUrlEn || book.coverUrl}
                          alt={displayTitle}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-xl font-serif font-bold text-white">
                            {displayTitle}
                          </h4>
                          {book.collectionNameEs && (
                            <span className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/90 font-medium">
                              {language === "es" ? book.collectionNameEs : book.collectionNameEn}
                            </span>
                          )}
                        </div>

                        {displayQuote && (
                          <p className="mt-1.5 text-sm italic font-serif text-amber-200/90">
                            {displayQuote}
                          </p>
                        )}

                        <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                          {book.formats.map((format) => {
                            const active = hasActiveFormatLink(format);
                            const marketLinks = (["es", "com", "mx"] as const).filter(
                              (market) => active && Boolean(format.links?.[market]?.trim())
                            );
                            const actionText =
                              format.status === "preorder"
                                ? language === "es"
                                  ? "Reservar en"
                                  : "Pre-order on"
                                : language === "es"
                                ? "Comprar en"
                                : "Buy on";

                            return (
                              <div
                                key={format.type}
                                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <div className="space-y-1">
                                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                                    <span className="font-semibold text-white">
                                      {language === "es" ? format.labelEs : format.labelEn}
                                    </span>
                                    <span className="text-neutral-500">·</span>
                                    <span className={`text-xs font-medium ${statusTextColor(format.status)}`}>
                                      {getBookStatusLabel(format.status, language)}
                                    </span>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-300">
                                    {(format.releaseDateEs || format.releaseDateEn) && (
                                      <span className="inline-flex items-center gap-1.5">
                                        <Calendar size={12} className="text-cyan-300 shrink-0" />
                                        {language === "es" ? format.releaseDateEs : format.releaseDateEn}
                                        {(format.releaseNoteEs || format.releaseNoteEn) && (
                                          <span className="text-neutral-400">
                                            ({language === "es" ? format.releaseNoteEs : format.releaseNoteEn})
                                          </span>
                                        )}
                                      </span>
                                    )}
                                    {format.pages && (
                                      <span className="text-neutral-400">
                                        {format.pages}{" "}
                                        {language === "es" ? "páginas" : "pages"}
                                        {format.pagesPendingConfirmation
                                          ? language === "es"
                                            ? " (pendiente de confirmación final)"
                                            : " (pending final confirmation)"
                                          : ""}
                                      </span>
                                    )}
                                    {format.asin && (
                                      <span className="font-mono text-[11px] text-neutral-400">
                                        ASIN: {format.asin}
                                        {format.asinPendingVerification
                                          ? language === "es"
                                            ? " · en verificación"
                                            : " · pending verification"
                                          : ""}
                                      </span>
                                    )}
                                    {format.isbn && (
                                      <span className="font-mono text-[11px] text-neutral-400">
                                        ISBN: {format.isbn}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 shrink-0">
                                  {marketLinks.length > 0 ? (
                                    marketLinks.map((market) => (
                                      <a
                                        key={market}
                                        href={format.links[market]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-neutral-200 transition-colors"
                                      >
                                        <BookOpen size={13} />
                                        <span>
                                          {actionText} {MARKET_LABELS[language][market]}
                                        </span>
                                        <ExternalLink size={11} className="opacity-70" />
                                      </a>
                                    ))
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                                      <Clock size={12} className="text-cyan-400/80" />
                                      {language === "es"
                                        ? "Enlace oficial pendiente de activación"
                                        : "Official link pending activation"}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {editorialNote && (
                          <p className="mt-3 flex items-start gap-2 text-xs text-neutral-400 leading-relaxed">
                            <Info size={13} className="text-amber-300/80 shrink-0 mt-0.5" />
                            <span>{editorialNote}</span>
                          </p>
                        )}

                        {!anyActive && (
                          <p className="mt-2 text-xs text-cyan-200/85 leading-relaxed">
                            {language === "es"
                              ? "Cuando la preventa o publicación oficial se confirme en Amazon, los enlaces activos aparecerán automáticamente aquí."
                              : "Once pre-order or official publication is confirmed on Amazon, active links will appear here automatically."}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-neutral-400">
                {language === "es"
                  ? "Solo se muestran enlaces oficiales verificados de Amazon. No se publican precios ni fechas sin confirmar."
                  : "Only verified official Amazon links are displayed. Unconfirmed prices or availability are never listed."}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
              >
                {language === "es" ? "Cerrar" : "Close"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
