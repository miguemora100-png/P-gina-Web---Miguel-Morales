import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Save, Plus, BookOpen, SlidersHorizontal, CheckCircle2, AlertCircle, Upload } from "lucide-react";
import {
  CatalogBook,
  BookFormatConfig,
  AvailabilityStatus,
  BookCategory,
  SiteSettings,
  HeroSlideId,
  TickerMode,
  COLLECTION_MIND_UNIVERSE,
} from "../data/catalog";

interface CatalogManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  books: CatalogBook[];
  siteSettings: SiteSettings;
  language: "es" | "en";
  onSaveBook: (book: CatalogBook) => Promise<void>;
  onSaveSiteSettings: (settings: SiteSettings) => Promise<void>;
  onUploadBookAsset: (
    e: React.ChangeEvent<HTMLInputElement>,
    bookId: string,
    assetType: "cover" | "coverEn" | "back" | "spine"
  ) => Promise<void>;
}

const createEmptyFormat = (
  type: BookFormatConfig["type"],
  labelEs: string,
  labelEn: string
): BookFormatConfig => ({
  type,
  labelEs,
  labelEn,
  status: "upcoming",
  releaseDateEs: "",
  releaseDateEn: "",
  releaseNoteEs: "",
  releaseNoteEn: "",
  asin: "",
  isbn: "",
  pages: "",
  links: {},
});

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `libro-${Date.now()}`;

export const CatalogManagerModal: React.FC<CatalogManagerModalProps> = ({
  isOpen,
  onClose,
  books,
  siteSettings,
  language,
  onSaveBook,
  onSaveSiteSettings,
  onUploadBookAsset,
}) => {
  const [activeTab, setActiveTab] = useState<"catalog" | "settings">("catalog");
  const [selectedBookId, setSelectedBookId] = useState<string>(books[0]?.id || "");
  const [draftBook, setDraftBook] = useState<CatalogBook | null>(null);
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(siteSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    setDraftSettings(siteSettings);
  }, [siteSettings, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const found = books.find((b) => b.id === selectedBookId) || books[0];
    if (found) {
      setSelectedBookId(found.id);
      setDraftBook(JSON.parse(JSON.stringify(found)));
    }
    setFeedback(null);
  }, [isOpen, selectedBookId, books]);

  const handleSelectBook = (id: string) => {
    setSelectedBookId(id);
    const found = books.find((b) => b.id === id);
    if (found) {
      setDraftBook(JSON.parse(JSON.stringify(found)));
    }
    setFeedback(null);
  };

  const handleCreateNewBook = () => {
    const newId = `nuevo-libro-${Date.now()}`;
    const newBook: CatalogBook = {
      id: newId,
      slug: newId,
      title: "Nuevo título",
      titleEn: "New title",
      author: "Miguel Morales Moshiashvili",
      category: "science",
      collectionId: COLLECTION_MIND_UNIVERSE.id,
      collectionNameEs: COLLECTION_MIND_UNIVERSE.nameEs,
      collectionNameEn: COLLECTION_MIND_UNIVERSE.nameEn,
      subtitleEs: "Colección El universo de la mente · Divulgación científica",
      subtitleEn: "El universo de la mente · Popular science",
      promoQuoteEs: "",
      promoQuoteEn: "",
      descriptionEs: "",
      descriptionEn: "",
      synopsisEs: "",
      synopsisEn: "",
      topicsEs: [],
      topicsEn: [],
      noteEs: "",
      noteEn: "",
      coverUrl: "/assets/aistudio/1797591411_8e881b_ecbf2e81.png",
      spineColor: "#0c2233",
      isPreRendered3DMockup: false,
      formats: [
        createEmptyFormat("kindle", "Kindle", "Kindle"),
        createEmptyFormat("paperback", "Tapa blanda", "Paperback"),
        createEmptyFormat("hardcover", "Tapa dura", "Hardcover"),
      ],
      order: books.length + 1,
      visible: false,
    };
    setSelectedBookId(newId);
    setDraftBook(newBook);
    setFeedback(null);
  };

  const updateFormatField = (
    idx: number,
    patch: Partial<BookFormatConfig>
  ) => {
    if (!draftBook) return;
    const nextFormats = [...draftBook.formats];
    nextFormats[idx] = { ...nextFormats[idx], ...patch };
    setDraftBook({ ...draftBook, formats: nextFormats });
  };

  const updateFormatLink = (
    idx: number,
    market: "es" | "com" | "mx",
    value: string
  ) => {
    if (!draftBook) return;
    const nextFormats = [...draftBook.formats];
    nextFormats[idx] = {
      ...nextFormats[idx],
      links: { ...nextFormats[idx].links, [market]: value },
    };
    setDraftBook({ ...draftBook, formats: nextFormats });
  };

  const handlePersistBook = async () => {
    if (!draftBook) return;
    setIsSaving(true);
    setFeedback(null);
    try {
      const normalized: CatalogBook = {
        ...draftBook,
        slug: draftBook.slug.trim() ? slugify(draftBook.slug) : slugify(draftBook.title),
      };
      await onSaveBook(normalized);
      setFeedback({
        type: "ok",
        text:
          language === "es"
            ? "Libro guardado y sincronizado en Firestore."
            : "Book saved and synced to Firestore.",
      });
    } catch (err) {
      setFeedback({
        type: "err",
        text:
          err instanceof Error
            ? err.message
            : language === "es"
            ? "No se pudo guardar el libro."
            : "Failed to save book.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePersistSettings = async () => {
    setIsSaving(true);
    setFeedback(null);
    try {
      await onSaveSiteSettings(draftSettings);
      setFeedback({
        type: "ok",
        text:
          language === "es"
            ? "Configuración de portada y franja guardada."
            : "Hero and ticker settings saved.",
      });
    } catch (err) {
      setFeedback({
        type: "err",
        text:
          err instanceof Error
            ? err.message
            : language === "es"
            ? "No se pudo guardar la configuración."
            : "Failed to save settings.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-[2rem] border border-amber-500/25 bg-[#09111f] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 bg-[#0b1526]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-amber-300 font-bold">
                  {language === "es" ? "Panel privado del autor" : "Private author panel"}
                </p>
                <h2 className="text-xl font-serif font-bold text-white">
                  {language === "es"
                    ? "Gestión de catálogo y lanzamientos"
                    : "Catalog & launch manager"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 text-neutral-300 hover:bg-white/15 hover:text-white transition-colors"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 px-6 py-3 bg-[#0a1322]">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("catalog");
                  setFeedback(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "catalog"
                    ? "bg-white text-neutral-950"
                    : "text-neutral-300 hover:bg-white/10"
                }`}
              >
                <BookOpen size={14} />
                {language === "es" ? "Catálogo de libros" : "Book catalog"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("settings");
                  setFeedback(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "settings"
                    ? "bg-white text-neutral-950"
                    : "text-neutral-300 hover:bg-white/10"
                }`}
              >
                <SlidersHorizontal size={14} />
                {language === "es"
                  ? "Portada y franja de novedades"
                  : "Hero & news ticker"}
              </button>
            </div>

            {/* Feedback Banner */}
            {feedback && (
              <div
                className={`mx-6 mt-4 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium ${
                  feedback.type === "ok"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                    : "border-red-500/35 bg-red-500/10 text-red-200"
                }`}
              >
                {feedback.type === "ok" ? (
                  <CheckCircle2 size={15} />
                ) : (
                  <AlertCircle size={15} />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === "catalog" ? (
                <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
                  {/* Book selector sidebar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                        {language === "es" ? "Títulos" : "Titles"}
                      </span>
                      <button
                        type="button"
                        onClick={handleCreateNewBook}
                        className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-1 text-[10px] font-bold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                      >
                        <Plus size={12} />
                        {language === "es" ? "Añadir" : "Add"}
                      </button>
                    </div>
                    {books.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => handleSelectBook(book.id)}
                        className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-colors ${
                          selectedBookId === book.id
                            ? "border-amber-400/50 bg-amber-500/10 text-white"
                            : "border-white/10 bg-white/[0.02] text-neutral-300 hover:bg-white/[0.06]"
                        }`}
                      >
                        <p className="text-sm font-serif font-semibold leading-snug">
                          {book.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400 mt-0.5">
                          {book.category === "science" ? "Divulgación" : "Thriller"} ·{" "}
                          {book.visible ? "Visible" : "Oculto"}
                        </p>
                      </button>
                    ))}
                  </div>

                  {/* Book Editor Form */}
                  {draftBook && (
                    <div className="space-y-6">
                      {/* Basic metadata */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                        <label className="space-y-1">
                          <span className="text-[11px] text-neutral-400 font-medium">Título oficial (ES)</span>
                          <input
                            type="text"
                            value={draftBook.title}
                            onChange={(e) => setDraftBook({ ...draftBook, title: e.target.value })}
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>
                        <label className="space-y-1">
                          <span className="text-[11px] text-neutral-400 font-medium">Título (EN)</span>
                          <input
                            type="text"
                            value={draftBook.titleEn}
                            onChange={(e) => setDraftBook({ ...draftBook, titleEn: e.target.value })}
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>

                        <label className="space-y-1">
                          <span className="text-[11px] text-neutral-400 font-medium">Categoría</span>
                          <select
                            value={draftBook.category}
                            onChange={(e) => {
                              const category = e.target.value as BookCategory;
                              setDraftBook({
                                ...draftBook,
                                category,
                                collectionId:
                                  category === "science" ? COLLECTION_MIND_UNIVERSE.id : undefined,
                                collectionNameEs:
                                  category === "science" ? COLLECTION_MIND_UNIVERSE.nameEs : undefined,
                                collectionNameEn:
                                  category === "science" ? COLLECTION_MIND_UNIVERSE.nameEn : undefined,
                              });
                            }}
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          >
                            <option value="thriller">Thriller psicológico</option>
                            <option value="science">Divulgación científica</option>
                          </select>
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                          <label className="space-y-1">
                            <span className="text-[11px] text-neutral-400 font-medium">Orden</span>
                            <input
                              type="number"
                              value={draftBook.order}
                              onChange={(e) =>
                                setDraftBook({ ...draftBook, order: Number(e.target.value) || 1 })
                              }
                              className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                            />
                          </label>
                          <label className="flex items-end gap-2 pb-2 text-xs text-neutral-200 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={draftBook.visible}
                              onChange={(e) =>
                                setDraftBook({ ...draftBook, visible: e.target.checked })
                              }
                              className="accent-amber-400 w-4 h-4"
                            />
                            <span>Visible en web</span>
                          </label>
                        </div>

                        <label className="space-y-1 sm:col-span-2">
                          <span className="text-[11px] text-neutral-400 font-medium">
                            Frase promocional (ES)
                          </span>
                          <input
                            type="text"
                            value={draftBook.promoQuoteEs || ""}
                            onChange={(e) =>
                              setDraftBook({ ...draftBook, promoQuoteEs: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>

                        <label className="space-y-1 sm:col-span-2">
                          <span className="text-[11px] text-neutral-400 font-medium">
                            Descripción breve (ES)
                          </span>
                          <textarea
                            rows={2}
                            value={draftBook.descriptionEs}
                            onChange={(e) =>
                              setDraftBook({ ...draftBook, descriptionEs: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>

                        <label className="space-y-1 sm:col-span-2">
                          <span className="text-[11px] text-neutral-400 font-medium">
                            Sinopsis oficial (ES)
                          </span>
                          <textarea
                            rows={4}
                            value={draftBook.synopsisEs}
                            onChange={(e) =>
                              setDraftBook({ ...draftBook, synopsisEs: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>

                        <label className="space-y-1 sm:col-span-2">
                          <span className="text-[11px] text-neutral-400 font-medium">
                            Sinopsis oficial (EN)
                          </span>
                          <textarea
                            rows={3}
                            value={draftBook.synopsisEn}
                            onChange={(e) =>
                              setDraftBook({ ...draftBook, synopsisEn: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/50"
                          />
                        </label>
                      </div>

                      {/* Image assets */}
                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                          {language === "es" ? "Portada, contraportada y lomo" : "Cover, back & spine"}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          {(
                            [
                              { type: "cover", label: "Portada ES" },
                              { type: "coverEn", label: "Portada EN" },
                              { type: "back", label: "Contraportada" },
                              { type: "spine", label: "Lomo" },
                            ] as const
                          ).map((asset) => (
                            <label
                              key={asset.type}
                              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white hover:bg-white/15 cursor-pointer transition-colors"
                            >
                              <Upload size={13} />
                              <span>{asset.label}</span>
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => onUploadBookAsset(e, draftBook.id, asset.type)}
                              />
                            </label>
                          ))}
                          <label className="flex items-center gap-2 text-xs text-neutral-300 cursor-pointer ml-auto">
                            <input
                              type="checkbox"
                              checked={Boolean(draftBook.isPreRendered3DMockup)}
                              onChange={(e) =>
                                setDraftBook({
                                  ...draftBook,
                                  isPreRendered3DMockup: e.target.checked,
                                })
                              }
                              className="accent-cyan-400 w-4 h-4"
                            />
                            <span>Mockup 3D pre-renderizado</span>
                          </label>
                        </div>
                      </div>

                      {/* Independent formats & Amazon links */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                            {language === "es"
                              ? "Disponibilidad y enlaces de Amazon por formato"
                              : "Availability & Amazon links by format"}
                          </p>
                        </div>

                        {draftBook.formats.map((format, idx) => (
                          <div
                            key={format.type}
                            className="rounded-2xl border border-white/10 bg-[#0b1526]/80 p-4 space-y-3"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <span className="text-[11px] text-neutral-400 block mb-1">
                                  Formato
                                </span>
                                <p className="text-sm font-semibold text-white pt-1.5">
                                  {format.labelEs}
                                </p>
                              </div>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">Estado oficial</span>
                                <select
                                  value={format.status}
                                  onChange={(e) =>
                                    updateFormatField(idx, {
                                      status: e.target.value as AvailabilityStatus,
                                    })
                                  }
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                >
                                  <option value="upcoming">Próximamente</option>
                                  <option value="preorder">Disponible en preventa</option>
                                  <option value="available">Disponible</option>
                                  <option value="unavailable">Temporalmente no disponible</option>
                                </select>
                              </label>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">
                                  Fecha prevista (ES)
                                </span>
                                <input
                                  type="text"
                                  value={format.releaseDateEs || ""}
                                  onChange={(e) =>
                                    updateFormatField(idx, { releaseDateEs: e.target.value })
                                  }
                                  placeholder="24 de diciembre de 2026"
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                />
                              </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">ASIN</span>
                                <input
                                  type="text"
                                  value={format.asin || ""}
                                  onChange={(e) =>
                                    updateFormatField(idx, { asin: e.target.value })
                                  }
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs font-mono text-white outline-none"
                                />
                              </label>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">ISBN</span>
                                <input
                                  type="text"
                                  value={format.isbn || ""}
                                  onChange={(e) =>
                                    updateFormatField(idx, { isbn: e.target.value })
                                  }
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs font-mono text-white outline-none"
                                />
                              </label>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">Páginas</span>
                                <input
                                  type="text"
                                  value={format.pages || ""}
                                  onChange={(e) =>
                                    updateFormatField(idx, { pages: e.target.value })
                                  }
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                />
                              </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">
                                  Enlace Amazon.es
                                </span>
                                <input
                                  type="url"
                                  value={format.links?.es || ""}
                                  onChange={(e) => updateFormatLink(idx, "es", e.target.value)}
                                  placeholder="https://www.amazon.es/..."
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                />
                              </label>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">
                                  Enlace Amazon.com
                                </span>
                                <input
                                  type="url"
                                  value={format.links?.com || ""}
                                  onChange={(e) => updateFormatLink(idx, "com", e.target.value)}
                                  placeholder="https://www.amazon.com/..."
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                />
                              </label>
                              <label className="space-y-1">
                                <span className="text-[11px] text-neutral-400">
                                  Enlace Amazon.com.mx
                                </span>
                                <input
                                  type="url"
                                  value={format.links?.mx || ""}
                                  onChange={(e) => updateFormatLink(idx, "mx", e.target.value)}
                                  placeholder="https://www.amazon.com.mx/..."
                                  className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3 py-2 text-xs text-white outline-none"
                                />
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={handlePersistBook}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 hover:bg-neutral-200 disabled:opacity-50 transition-colors"
                        >
                          <Save size={15} />
                          {isSaving
                            ? language === "es"
                              ? "Guardando..."
                              : "Saving..."
                            : language === "es"
                            ? "Guardar cambios del libro"
                            : "Save book changes"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="max-w-2xl space-y-6">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
                    <label className="block space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        {language === "es"
                          ? "Diapositiva prioritaria del carrusel principal"
                          : "Priority hero carousel slide"}
                      </span>
                      <select
                        value={draftSettings.heroPrioritySlide}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            heroPrioritySlide: e.target.value as HeroSlideId,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#070d18] px-4 py-3 text-sm text-white outline-none"
                      >
                        <option value="universo-de-la-mente">
                          El universo de la mente (Nueva colección)
                        </option>
                        <option value="el-efecto-strauss">El Efecto Strauss</option>
                        <option value="el-senuelo">El Señuelo</option>
                        <option value="autor">Sobre el autor</option>
                      </select>
                    </label>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
                    <label className="block space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                        {language === "es"
                          ? "Mensajes activos en la franja de novedades"
                          : "Active news ticker messages"}
                      </span>
                      <select
                        value={draftSettings.tickerMode}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            tickerMode: e.target.value as TickerMode,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#070d18] px-4 py-3 text-sm text-white outline-none"
                      >
                        <option value="both">Alternar colección y próxima novela</option>
                        <option value="collection">Solo El universo de la mente</option>
                        <option value="novel">Solo próxima novela en curso</option>
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-neutral-400">
                        Texto de la colección (ES)
                      </span>
                      <input
                        type="text"
                        value={draftSettings.collectionTickerEs}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            collectionTickerEs: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-neutral-400">
                        Texto de la colección (EN)
                      </span>
                      <input
                        type="text"
                        value={draftSettings.collectionTickerEn}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            collectionTickerEn: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-neutral-400">
                        Anuncio próxima novela (ES)
                      </span>
                      <input
                        type="text"
                        value={draftSettings.novelTickerEs}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            novelTickerEs: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#070d18] px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={handlePersistSettings}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 hover:bg-neutral-200 disabled:opacity-50 transition-colors"
                    >
                      <Save size={15} />
                      {isSaving
                        ? language === "es"
                          ? "Guardando..."
                          : "Saving..."
                        : language === "es"
                        ? "Guardar configuración"
                        : "Save settings"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
