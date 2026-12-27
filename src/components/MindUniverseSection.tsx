import React from "react";
import { motion } from "motion/react";
import { BookOpen, Calendar, Facebook, Twitter, Linkedin, ExternalLink, Clock } from "lucide-react";
import neuroCollectionBackdrop from "../assets/images/neuro_collection_backdrop_1797697162650.jpg";
import {
  CatalogBook,
  COLLECTION_MIND_UNIVERSE,
  getBookPrimaryAction,
  getBookStatusLabel,
} from "../data/catalog";
import { Book3DMockup } from "./Book3DMockup";

interface MindUniverseSectionProps {
  books: CatalogBook[];
  language: "es" | "en";
  isAdmin?: boolean;
  onCoverUpload?: (e: React.ChangeEvent<HTMLInputElement>, bookId: string, isEn: boolean) => void;
  onExtraAssetUpload?: (
    e: React.ChangeEvent<HTMLInputElement>,
    bookId: string,
    assetType: "back" | "spine"
  ) => void;
  onOpenSynopsis: (book: CatalogBook) => void;
  onOpenAvailability: (book: CatalogBook) => void;
}

export const MindUniverseSection: React.FC<MindUniverseSectionProps> = ({
  books,
  language,
  isAdmin,
  onCoverUpload,
  onExtraAssetUpload,
  onOpenSynopsis,
  onOpenAvailability,
}) => {
  const collectionBooks = books
    .filter((b) => b.visible && b.collectionId === COLLECTION_MIND_UNIVERSE.id)
    .sort((a, b) => a.order - b.order);

  const paragraphs =
    language === "es"
      ? COLLECTION_MIND_UNIVERSE.paragraphsEs
      : COLLECTION_MIND_UNIVERSE.paragraphsEn;

  const shareBaseUrl = (book: CatalogBook) =>
    `https://www.miguelmoralesbooks.com/?libro=${encodeURIComponent(book.slug)}`;

  return (
    <section
      id="universo-de-la-mente"
      className="relative py-28 md:py-32 overflow-hidden bg-[#060d18] border-b border-cyan-900/35"
    >
      {/* Atmospheric neuroscience backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img
          src={neuroCollectionBackdrop}
          alt={
            language === "es"
              ? "Atmósfera de redes neuronales para la colección El universo de la mente"
              : "Subtle neural network atmosphere for El universo de la mente"
          }
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-35 md:opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-[#06101c]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070b14] via-transparent to-[#070911]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(14,116,144,0.16),transparent_62%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Collection Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-3xl mb-16 md:mb-20"
        >
          <p className="text-xs uppercase tracking-[0.42em] text-amber-300/95 font-bold mb-3">
            {language === "es"
              ? COLLECTION_MIND_UNIVERSE.eyebrowEs
              : COLLECTION_MIND_UNIVERSE.eyebrowEn}
          </p>
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-cyan-200/85 font-medium mb-6">
            {language === "es"
              ? COLLECTION_MIND_UNIVERSE.sublineEs
              : COLLECTION_MIND_UNIVERSE.sublineEn}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light tracking-tight text-white leading-[1.15] mb-8">
            {language === "es"
              ? COLLECTION_MIND_UNIVERSE.introTitleEs
              : COLLECTION_MIND_UNIVERSE.introTitleEn}
          </h2>
          <div className="space-y-5 text-base sm:text-lg text-neutral-300 leading-relaxed font-serif font-light">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </motion.div>

        {/* Equal-importance Book Grid (3 side-by-side on desktop, stacked on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 xl:gap-8 items-stretch">
          {collectionBooks.map((book, idx) => {
            const coverUrlVal =
              language === "es" ? book.coverUrl : book.coverUrlEn || book.coverUrl;
            const spineColorVal =
              language === "es" ? book.spineColor : book.spineColorEn || book.spineColor;
            const topics =
              (language === "es" ? book.topicsEs : book.topicsEn) || [];
            const action = getBookPrimaryAction(book, language);
            const displayTitle = language === "es" ? book.title : book.titleEn;
            const displayQuote =
              language === "es" ? book.promoQuoteEs : book.promoQuoteEn;
            const displayDesc =
              language === "es" ? book.descriptionEs : book.descriptionEn;
            const editorialNote =
              language === "es" ? book.editorialNoteEs : book.editorialNoteEn;

            return (
              <motion.article
                key={book.id}
                id={`coleccion-${book.slug}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.12, duration: 0.7, ease: "easeOut" }}
                className="flex flex-col rounded-[2.5rem] border border-cyan-500/20 bg-[#081321]/82 backdrop-blur-xl p-6 sm:p-7 xl:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.62)] hover:border-amber-400/35 transition-colors duration-500"
              >
                {/* Cover presentation */}
                <div className="relative flex items-center justify-center pt-2 pb-6">
                  <div className="pointer-events-none absolute inset-x-10 bottom-4 h-16 bg-gradient-to-t from-cyan-950/35 to-transparent blur-2xl" />
                  <Book3DMockup
                    id={book.id}
                    title={book.title}
                    titleEn={book.titleEn}
                    subtitle={book.subtitleEs}
                    subtitleEn={book.subtitleEn}
                    synopsis={book.synopsisEs}
                    synopsisEn={book.synopsisEn}
                    coverUrl={coverUrlVal}
                    backCoverUrl={book.backCoverUrl}
                    spineUrl={book.spineUrl}
                    spineColor={spineColorVal}
                    language={language}
                    isAdmin={isAdmin}
                    isPreRendered3DMockup={book.isPreRendered3DMockup}
                    collectionAccent="science"
                    editionLabel="CIENCIA"
                    isbn={book.formats.find((f) => f.isbn)?.isbn}
                    onCoverUpload={
                      onCoverUpload
                        ? (e, isEn) => onCoverUpload(e, book.id, isEn)
                        : undefined
                    }
                    onExtraAssetUpload={
                      onExtraAssetUpload
                        ? (e, assetType) => onExtraAssetUpload(e, book.id, assetType)
                        : undefined
                    }
                  />
                </div>

                {/* Book Copy */}
                <div className="flex-1 flex flex-col border-t border-white/10 pt-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300/90 font-medium mb-2">
                    {language === "es"
                      ? "Colección El universo de la mente · Divulgación científica"
                      : "El universo de la mente · Popular science"}
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight leading-snug">
                    {displayTitle}
                  </h3>

                  {displayQuote && (
                    <blockquote className="mt-4 border-l-2 border-amber-400/55 pl-4 text-base italic font-serif text-amber-100/90 leading-relaxed">
                      {displayQuote}
                    </blockquote>
                  )}

                  <p className="mt-4 text-base text-neutral-300 leading-relaxed">
                    {displayDesc}
                  </p>

                  {/* Topics as clean typographic list separated by middle dots */}
                  {topics.length > 0 && (
                    <p className="mt-5 text-xs uppercase tracking-[0.14em] text-cyan-200/80 leading-relaxed">
                      {topics.join(" · ")}
                    </p>
                  )}

                  {/* Per-format release summary */}
                  <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-neutral-300">
                    {book.formats.map((format) => (
                      <div
                        key={format.type}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="font-medium text-neutral-100 inline-flex items-center gap-2">
                          <Calendar size={12} className="text-amber-300/90 shrink-0" />
                          {language === "es" ? format.labelEs : format.labelEn}
                        </span>
                        <span className="text-neutral-300 text-right">
                          {format.releaseDateEs || format.releaseDateEn
                            ? language === "es"
                              ? format.releaseDateEs
                              : format.releaseDateEn
                            : getBookStatusLabel(format.status, language)}
                          {(format.releaseNoteEs || format.releaseNoteEn) && (
                            <span className="text-neutral-400">
                              {" "}
                              · {language === "es" ? format.releaseNoteEs : format.releaseNoteEn}
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  {editorialNote && (
                    <p className="mt-3 text-xs text-neutral-400 leading-relaxed">
                      {editorialNote}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-auto pt-7 flex flex-wrap items-center gap-4">
                    {action.mode !== "modal" && action.href ? (
                      <a
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 transition hover:scale-105 hover:bg-neutral-100"
                      >
                        <BookOpen size={15} />
                        {action.label}
                        <ExternalLink size={12} className="opacity-65" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenAvailability(book)}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 transition hover:scale-105 hover:bg-neutral-100 cursor-pointer"
                      >
                        <Clock size={15} />
                        {action.label}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenSynopsis(book)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-200 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      <BookOpen size={15} className="text-amber-300" />
                      {language === "es" ? "Leer sinopsis" : "Read synopsis"}
                    </button>
                  </div>

                  {/* Share row */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                      {language === "es" ? "Compartir:" : "Share:"}
                    </span>
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          window.open(
                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                              shareBaseUrl(book)
                            )}`,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        }
                        className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label={`Compartir ${displayTitle} en Facebook`}
                      >
                        <Facebook size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          window.open(
                            `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                              `${displayTitle} — El universo de la mente`
                            )}&url=${encodeURIComponent(shareBaseUrl(book))}`,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        }
                        className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label={`Compartir ${displayTitle} en Twitter`}
                      >
                        <Twitter size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          window.open(
                            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                              shareBaseUrl(book)
                            )}`,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        }
                        className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label={`Compartir ${displayTitle} en LinkedIn`}
                      >
                        <Linkedin size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
