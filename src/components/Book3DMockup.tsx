import React, { useState, useRef, useEffect } from "react";
import { RotateCw, Play, Pause, Globe, RefreshCw, Eye, Image as ImageIcon } from "lucide-react";

export interface Book3DMockupProps {
  id: string;
  title: string;
  titleEn?: string;
  subtitle?: string;
  subtitleEn?: string;
  synopsis?: string;
  synopsisEn?: string;
  coverUrl: string;
  backCoverUrl?: string;
  spineUrl?: string;
  spineColor?: string;
  language: "es" | "en";
  isAdmin?: boolean;
  onCoverUpload?: (e: React.ChangeEvent<HTMLInputElement>, isEn: boolean) => void;
  onExtraAssetUpload?: (e: React.ChangeEvent<HTMLInputElement>, assetType: "back" | "spine") => void;
  className?: string;
  isHero?: boolean;
  isPreRendered3DMockup?: boolean;
  collectionAccent?: "amber" | "science";
  editionLabel?: string;
  isbn?: string;
  hideControls?: boolean;
}

export const Book3DMockup: React.FC<Book3DMockupProps> = ({
  id,
  title,
  titleEn,
  subtitle,
  subtitleEn,
  synopsis,
  synopsisEn,
  coverUrl,
  backCoverUrl,
  spineUrl,
  spineColor,
  language,
  isAdmin,
  onCoverUpload,
  onExtraAssetUpload,
  className = "",
  isHero = false,
  isPreRendered3DMockup = false,
  collectionAccent = "amber",
  editionLabel,
  isbn,
  hideControls = false,
}) => {
  const [rotY, setRotY] = useState(-18);
  const [rotX, setRotX] = useState(3);
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Subtle tilt state for pre-rendered 3D mockup PNGs
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotYRef = useRef(-18);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const displayTitle = language === "es" ? title : titleEn || title;
  const displaySubtitle = language === "es" ? subtitle : subtitleEn || subtitle;
  const displaySynopsis = language === "es" ? synopsis : synopsisEn || synopsis;
  const isScience = collectionAccent === "science";

  const resolvedSpineColor =
    spineColor ||
    (id === "el-senuelo"
      ? "#1a1614"
      : id === "el-efecto-strauss"
      ? "#0f172a"
      : isScience
      ? "#0c2233"
      : "#171a22");

  // Auto-rotation loop for 360° box mode only
  useEffect(() => {
    if (!isAutoRotate || reducedMotion) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    const animate = () => {
      setRotY((prev) => (prev + 0.65) % 360);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isAutoRotate, reducedMotion]);

  // If the author provided a pre-rendered 3D perspective PNG (and has not replaced it with flat front+back covers),
  // render it uncropped & undistorted with subtle interactive pointer tilt and zero fabricated spine/back art.
  const usePreRenderedMode = isPreRendered3DMockup && !backCoverUrl;

  if (usePreRenderedMode) {
    const handleTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        x: Number((-py * 8).toFixed(2)),
        y: Number((px * 11).toFixed(2)),
      });
    };

    const resetTilt = () => setTilt({ x: 0, y: 0 });

    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <div
          className="relative w-full py-2 flex items-center justify-center [perspective:1600px]"
          onPointerMove={handleTiltMove}
          onPointerLeave={resetTilt}
        >
          <div
            className={`group relative w-full ${
              isHero ? "max-w-[300px] sm:max-w-[340px]" : "max-w-[270px] sm:max-w-[305px]"
            } transition-transform duration-300 ease-out`}
            style={{
              transform: reducedMotion
                ? "none"
                : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* Subtle atmospheric floor halo */}
            <div
              className={`pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 h-8 w-3/4 rounded-full blur-2xl opacity-55 ${
                isScience ? "bg-[#0d3b4c]" : "bg-black"
              }`}
            />

            <img
              src={coverUrl}
              alt={`${displayTitle} — ${language === "es" ? "Portada oficial" : "Official cover"}`}
              loading={isHero ? "eager" : "lazy"}
              className="relative z-10 w-full h-auto max-h-[380px] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.72)] pointer-events-none"
              referrerPolicy="no-referrer"
            />

            {/* Admin asset upload overlay */}
            {isAdmin && (onCoverUpload || onExtraAssetUpload) && (
              <div className="absolute inset-0 z-30 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-black/80 p-4 opacity-0 hover:opacity-100 transition-opacity backdrop-blur-md">
                {onCoverUpload && (
                  <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                    <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center mb-1 text-white hover:bg-white hover:text-black transition-colors">
                      <Globe size={16} />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                      {language === "es" ? "Portada ES" : "Cover ES"}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => onCoverUpload(e, false)}
                      accept="image/*"
                    />
                  </label>
                )}
                {onExtraAssetUpload && (
                  <>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-cyan-500/20 flex items-center justify-center mb-1 text-cyan-200 hover:bg-cyan-400 hover:text-black transition-colors">
                        <ImageIcon size={16} />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                        {language === "es" ? "Contraportada" : "Back cover"}
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onExtraAssetUpload(e, "back")}
                        accept="image/*"
                      />
                    </label>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center mb-1 text-amber-200 hover:bg-amber-400 hover:text-black transition-colors">
                        <ImageIcon size={16} />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                        {language === "es" ? "Lomo" : "Spine"}
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onExtraAssetUpload(e, "spine")}
                        accept="image/*"
                      />
                    </label>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-neutral-400">
          <span>
            {language === "es" ? "Edición original" : "Original edition"}
          </span>
          {!reducedMotion && (tilt.x !== 0 || tilt.y !== 0) && (
            <button
              type="button"
              onClick={resetTilt}
              className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              title={language === "es" ? "Restablecer vista" : "Reset view"}
              aria-label={language === "es" ? "Restablecer vista" : "Reset view"}
            >
              <RefreshCw size={11} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Standard 360° interactive hardcover box for flat covers (thrillers or books with uploaded flat assets)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, label, input, a")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startRotYRef.current = rotY;
    if (isAutoRotate) setIsAutoRotate(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    setRotY(startRotYRef.current + deltaX * 0.9);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const spinFull360 = () => {
    setIsAutoRotate(false);
    setRotY((prev) => prev + 360);
  };

  const resetView = () => {
    setIsAutoRotate(false);
    setRotY(-18);
    setRotX(3);
  };

  const toggleBackView = () => {
    setIsAutoRotate(false);
    const normalized = ((rotY % 360) + 360) % 360;
    if (normalized > 90 && normalized < 270) {
      setRotY(0);
    } else {
      setRotY(180);
    }
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div
        className="relative w-full py-4 flex items-center justify-center [perspective:2400px] cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className={`relative aspect-[1/1.5] w-[205px] sm:w-[215px] [transform-style:preserve-3d] transition-transform ${
            isDragging
              ? "duration-0"
              : isAutoRotate
              ? "duration-75 ease-linear"
              : "duration-700 ease-out"
          }`}
          style={{
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          }}
        >
          {/* 1. FRONT COVER */}
          <div
            className="absolute inset-0 rounded-r-[3px] overflow-hidden border-y border-r border-white/10 shadow-2xl [transform:translateZ(21px)] bg-[#121620] backface-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <img
              src={coverUrl}
              alt={displayTitle}
              loading={isHero ? "eager" : "lazy"}
              className="h-full w-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-y-0 left-0 w-[3px] bg-black/40 z-30 pointer-events-none" />
            <div className="absolute inset-y-0 left-[3px] w-[1px] bg-white/15 z-30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-white/15 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)] pointer-events-none" />

            {id === "el-efecto-strauss" && !reducedMotion && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-[30deg] animate-shine" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_50%)] animate-pulse" />
              </div>
            )}

            {isAdmin && (onCoverUpload || onExtraAssetUpload) && (
              <div className="absolute inset-0 flex flex-wrap items-center justify-center bg-black/85 opacity-0 hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-md z-40 gap-3 p-4">
                {onCoverUpload && (
                  <>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center mb-1 text-white hover:bg-white hover:text-black transition-colors">
                        <Globe size={16} />
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">Portada ES</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onCoverUpload(e, false)}
                        accept="image/*"
                      />
                    </label>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center mb-1 text-white hover:bg-white hover:text-black transition-colors">
                        <Globe size={16} />
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">Portada EN</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onCoverUpload(e, true)}
                        accept="image/*"
                      />
                    </label>
                  </>
                )}
                {onExtraAssetUpload && (
                  <>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-cyan-500/20 flex items-center justify-center mb-1 text-cyan-200 hover:bg-cyan-400 hover:text-black transition-colors">
                        <ImageIcon size={16} />
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">Reverso</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onExtraAssetUpload(e, "back")}
                        accept="image/*"
                      />
                    </label>
                    <label className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center mb-1 text-amber-200 hover:bg-amber-400 hover:text-black transition-colors">
                        <ImageIcon size={16} />
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">Lomo</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => onExtraAssetUpload(e, "spine")}
                        accept="image/*"
                      />
                    </label>
                  </>
                )}
              </div>
            )}
          </div>

          {/* 2. SPINE */}
          <div
            className="absolute inset-y-0 w-[42px] overflow-hidden border-r border-white/15 shadow-inner"
            style={{
              left: "-21px",
              transform: "rotateY(-90deg)",
              transformOrigin: "center center",
              backgroundColor: resolvedSpineColor,
            }}
          >
            {spineUrl ? (
              <>
                <img
                  src={spineUrl}
                  alt={`${displayTitle} — ${language === "es" ? "Lomo" : "Spine"}`}
                  className="h-full w-full object-cover object-center pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
                <div className="absolute inset-x-0 top-3 h-px bg-white/20" />
                <div className="absolute inset-x-0 top-3.5 h-px bg-black/40" />
                <div className="absolute inset-x-0 bottom-3 h-px bg-white/20" />
                <div className="absolute inset-x-0 bottom-3.5 h-px bg-black/40" />

                <div className="absolute inset-0 flex flex-col items-center justify-between py-6 px-1 pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full border border-white/30 flex items-center justify-center">
                    <span className="text-[5px] text-white/50 font-serif">M</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center [writing-mode:vertical-rl] rotate-180 py-2">
                    <span className="text-[8px] sm:text-[9px] font-black text-white/90 uppercase tracking-[0.35em] whitespace-nowrap font-serif drop-shadow-sm">
                      {displayTitle}
                    </span>
                    <span className="text-[7px] text-amber-400/80 uppercase tracking-[0.25em] whitespace-nowrap mt-3 font-medium">
                      MIGUEL MORALES
                    </span>
                  </div>
                  <div className="text-[6px] font-mono tracking-widest text-white/40 uppercase">
                    {editionLabel || (isScience ? "CIENCIA" : "NOVELA")}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 3. PAGES (RIGHT) */}
          <div
            className="absolute inset-y-[2px] w-[38px] bg-[#f5f1e6] overflow-hidden border-l border-black/10"
            style={{
              right: "-19px",
              transform: "rotateY(90deg)",
              transformOrigin: "center center",
            }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #d4ccb8 0px, #f5f1e6 1px, #f5f1e6 3px)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/15 pointer-events-none" />
          </div>

          {/* 4. TOP PAGES */}
          <div
            className="absolute inset-x-[2px] h-[38px] bg-[#f2ede0] overflow-hidden border-b border-black/10"
            style={{
              top: "-19px",
              transform: "rotateX(90deg)",
              transformOrigin: "center center",
            }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #d4ccb8 0px, #f2ede0 1px, #f2ede0 3px)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/15 pointer-events-none" />
          </div>

          {/* 5. BOTTOM PAGES */}
          <div
            className="absolute inset-x-[2px] h-[38px] bg-[#eee8d8] overflow-hidden border-t border-black/10"
            style={{
              bottom: "-19px",
              transform: "rotateX(-90deg)",
              transformOrigin: "center center",
            }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #d4ccb8 0px, #eee8d8 1px, #eee8d8 3px)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15 pointer-events-none" />
          </div>

          {/* 6. BACK COVER */}
          <div
            className={`absolute inset-0 rounded-l-[3px] overflow-hidden border-y border-l border-white/10 shadow-2xl ${
              backCoverUrl ? "" : "p-4 flex flex-col justify-between"
            }`}
            style={{
              transform: "rotateY(180deg) translateZ(21px)",
              backgroundColor: resolvedSpineColor,
              backfaceVisibility: "hidden",
            }}
          >
            {backCoverUrl ? (
              <>
                <img
                  src={backCoverUrl}
                  alt={`${displayTitle} — ${language === "es" ? "Contraportada" : "Back cover"}`}
                  className="h-full w-full object-cover object-center pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-y-0 right-0 w-[3px] bg-black/35 pointer-events-none" />
                <div className="absolute inset-y-0 right-[3px] w-[1px] bg-white/10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tl from-black/15 via-transparent to-white/5 pointer-events-none" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-[3px] bg-black/40 z-30 pointer-events-none" />
                <div className="absolute inset-y-0 right-[3px] w-[1px] bg-white/10 z-30 pointer-events-none" />

                <div className="relative z-10">
                  <div className="text-[8px] uppercase tracking-[0.25em] text-amber-400 font-bold mb-2">
                    {displaySubtitle || (isScience ? "DIVULGACIÓN CIENTÍFICA" : "THRILLER PSICOLÓGICO")}
                  </div>
                  <h4 className="text-[11px] sm:text-xs font-bold text-white font-serif tracking-tight leading-snug line-clamp-2 mb-2">
                    «{displayTitle}»
                  </h4>
                  <p className="text-[7.5px] sm:text-[8px] text-neutral-300 leading-relaxed line-clamp-6 font-serif opacity-90 text-justify">
                    {displaySynopsis ||
                      "Una trama vertiginosa donde la obsesión, la verdad fragmentada y el suspense psicológico mantienen al lector al límite."}
                  </p>
                </div>

                {isbn ? (
                  <div className="relative z-10 pt-2 border-t border-white/15 flex items-end justify-between">
                    <div className="bg-white px-2 py-1 rounded-[2px] shadow-sm flex flex-col items-center">
                      <span className="text-[6px] font-mono font-bold text-black tracking-tight">
                        ISBN {isbn}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 pt-2 border-t border-white/15 flex items-center justify-between text-[6px] uppercase tracking-[0.2em] text-white/50">
                    <span>Miguel Morales</span>
                    <span>{isScience ? "El universo de la mente" : "Edición oficial"}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[85%] h-8 bg-black/95 blur-2xl rounded-full opacity-60 pointer-events-none transition-transform duration-300"
          style={{
            transform: `translateX(-50%) scaleX(${0.9 + Math.abs(Math.cos((rotY * Math.PI) / 180)) * 0.25})`,
          }}
        />
      </div>

      {!hideControls && (
        <>
          {/* 360° Interactive Control Dock */}
          <div className="mt-3 flex items-center gap-1.5 sm:gap-2 bg-[#0d1424]/90 backdrop-blur-md px-2.5 sm:px-3 py-1.5 rounded-full border border-white/10 shadow-lg text-xs z-30 whitespace-nowrap">
            <button
              type="button"
              onClick={spinFull360}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-[10px] font-bold tracking-wider uppercase transition-all"
              title={language === "es" ? "Giro completo 360°" : "Full 360° spin"}
            >
              <RotateCw size={12} className={!reducedMotion ? "animate-spin-slow" : ""} />
              <span>360°</span>
            </button>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setIsAutoRotate(!isAutoRotate)}
                className={`p-1.5 rounded-full transition-colors ${
                  isAutoRotate ? "bg-amber-500 text-black" : "text-neutral-400 hover:text-white hover:bg-white/10"
                }`}
                title={
                  isAutoRotate
                    ? language === "es"
                      ? "Pausar giro automático"
                      : "Pause auto-spin"
                    : language === "es"
                    ? "Giro automático continuo"
                    : "Continuous auto-spin"
                }
                aria-label={isAutoRotate ? "Pausar giro" : "Iniciar giro"}
              >
                {isAutoRotate ? <Pause size={12} /> : <Play size={12} />}
              </button>
            )}

            <button
              type="button"
              onClick={toggleBackView}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors text-[10px] font-medium"
              title={language === "es" ? "Ver contraportada / frontal" : "View back / front cover"}
            >
              <Eye size={12} />
              <span className="hidden sm:inline">
                {((rotY % 360) + 360) % 360 > 90 && ((rotY % 360) + 360) % 360 < 270
                  ? language === "es"
                    ? "Frontal"
                    : "Front"
                  : language === "es"
                  ? "Reverso"
                  : "Back"}
              </span>
            </button>

            <button
              type="button"
              onClick={resetView}
              className="p-1.5 rounded-full text-neutral-500 hover:text-white hover:bg-white/10 transition-colors"
              title={language === "es" ? "Restablecer ángulo" : "Reset angle"}
              aria-label={language === "es" ? "Restablecer ángulo" : "Reset angle"}
            >
              <RefreshCw size={11} />
            </button>
          </div>

          <span className="text-[9px] text-neutral-500 tracking-wider mt-1.5 uppercase font-mono text-center whitespace-nowrap">
            {language === "es" ? "⇄ Arrastra para girar en 360°" : "⇄ Drag to rotate 360°"}
          </span>
        </>
      )}
    </div>
  );
};
