import React, { useState, useEffect, useCallback } from 'react';
import { Project } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { LazyImage } from './LazyImage';
import { isVideoUrl } from '../api';
import { X, ArrowRight, ArrowLeftRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onInquireProject: (projectName: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onInquireProject,
}) => {
  const [activeTab, setActiveTab] = useState<'fotos' | 'antes-despues'>('fotos');

  const allMedia = project
    ? Array.from(
        new Set(
          [project.heroImage, ...(project.gallery || [])].filter(Boolean) as string[]
        )
      )
    : [];

  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    setActiveTab('fotos');
    setActiveIndex(0);
  }, [project?.id]);

  const handlePrev = useCallback(() => {
    if (allMedia.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length);
  }, [allMedia.length]);

  const handleNext = useCallback(() => {
    if (allMedia.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % allMedia.length);
  }, [allMedia.length]);

  useEffect(() => {
    if (!project || activeTab !== 'fotos' || allMedia.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, activeTab, allMedia.length, handlePrev, handleNext]);

  if (!project) return null;

  const activeMedia = allMedia[activeIndex] || project.heroImage;
  const activeIsVideo = isVideoUrl(activeMedia);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div
        id="project-detail-modal-container"
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-[#e5e5e5] overflow-hidden my-auto flex flex-col max-h-[92vh]"
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-[#eeeeee] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#f3f3f3] text-[#111111] border border-[#e5e5e5]">
              {project.category}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-[#111111]">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#5e5e5e] hover:text-black hover:bg-[#f3f3f3] rounded-full transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 border-b border-[#eeeeee] flex gap-4 bg-[#fcfcfc] shrink-0 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('fotos')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'fotos'
                ? 'border-[#111111] text-[#111111]'
                : 'border-transparent text-[#5e5e5e] hover:text-[#111111]'
            }`}
          >
            <span>Galería & Vistas</span>
            {allMedia.length > 1 && (
              <span className="px-1.5 py-0.5 rounded-full bg-neutral-200 text-neutral-800 text-[10px] font-extrabold">
                {allMedia.length}
              </span>
            )}
          </button>
          {project.beforeImage && (
            <button
              onClick={() => setActiveTab('antes-despues')}
              className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'antes-despues'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-neutral-600 hover:text-[#111111]'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Antes y Después</span>
            </button>
          )}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'fotos' && (
            <div className="space-y-6">
              {/* Key Project Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-[#f9f9f9] border border-[#e5e5e5] rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5e5e5e] block">
                    Superficie
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#111111] block mt-0.5">
                    {project.area}
                  </span>
                </div>
                <div className="p-3.5 bg-[#f9f9f9] border border-[#e5e5e5] rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5e5e5e] block">
                    Año de Ejecución
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#111111] block mt-0.5">
                    {project.year}
                  </span>
                </div>
                <div className="p-3.5 bg-[#f9f9f9] border border-[#e5e5e5] rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5e5e5e] block">
                    Alcance
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#111111] block mt-0.5">
                    {project.scope}
                  </span>
                </div>
                <div className="p-3.5 bg-[#f9f9f9] border border-[#e5e5e5] rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5e5e5e] block">
                    Estado
                  </span>
                  <span className="text-base sm:text-lg font-bold text-emerald-700 block mt-0.5">
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Active Media Viewer — uncropped original aspect ratio on clean white background with prev/next arrows */}
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden h-[340px] sm:h-[460px] bg-white border border-[#e5e5e5] flex items-center justify-center">
                  {activeIsVideo ? (
                    <video
                      key={activeMedia}
                      src={activeMedia}
                      controls
                      playsInline
                      className="w-full h-full object-contain bg-white"
                    />
                  ) : (
                    <LazyImage
                      src={activeMedia}
                      alt={project.title}
                      className="w-full h-full object-contain"
                      containerClassName="w-full h-full bg-white"
                    />
                  )}

                  {/* Left / Right Gallery Navigation Arrows */}
                  {allMedia.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Imagen anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#111111] border border-[#e5e5e5] shadow-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Imagen siguiente"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#111111] border border-[#e5e5e5] shadow-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-bold tracking-wider backdrop-blur-xs">
                        {activeIndex + 1} / {allMedia.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Project Title & Description cleanly below the photo */}
                {project.description && (
                  <div className="px-1">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#5e5e5e] block mb-0.5">
                      {project.scope} • {project.year}
                    </span>
                    <p className="text-sm text-[#444748] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Multi-Media Thumbnails */}
              {allMedia.length > 1 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#5e5e5e]">
                      Galería del Proyecto ({allMedia.length} archivos)
                    </span>
                    <span className="text-[11px] text-neutral-400 font-medium">
                      Usá las flechas o hacé clic en cualquier miniatura
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {allMedia.map((mediaUrl, idx) => {
                      const isCurrent = idx === activeIndex;
                      const isCover = mediaUrl === project.heroImage;
                      const isVid = isVideoUrl(mediaUrl);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all cursor-pointer group bg-white ${
                            isCurrent
                              ? 'border-black ring-2 ring-black/20 shadow-md scale-[1.02]'
                              : 'border-[#e5e5e5] opacity-80 hover:opacity-100 hover:border-neutral-400'
                          }`}
                        >
                          {isVid ? (
                            <div className="w-full h-full bg-neutral-900 flex items-center justify-center relative">
                              <video
                                src={mediaUrl}
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-70"
                              />
                              <span className="absolute inset-0 flex items-center justify-center">
                                <span className="w-7 h-7 rounded-full bg-white/90 text-black flex items-center justify-center shadow">
                                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                </span>
                              </span>
                            </div>
                          ) : (
                            <img
                              src={mediaUrl}
                              alt={`${project.title} foto ${idx + 1}`}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          {isCover && (
                            <span className="absolute bottom-1 left-1 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider backdrop-blur-xs">
                              Portada
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'antes-despues' && project.beforeImage && (
            <div className="space-y-4">
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage || project.heroImage}
                title={`Transformación de ${project.title}`}
                subtitle="Deslizá el cursor o tocá para comparar el estado previo y la obra finalizada"
                heightClass="max-h-[480px]"
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#fcfcfc] border-t border-[#eeeeee] flex items-center justify-between shrink-0">
          <div className="text-xs text-[#5e5e5e]">
            Romero Estudio • Arquitectura Integral
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#e5e5e5] hover:bg-[#f3f3f3] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <button
              onClick={() => {
                onClose();
                onInquireProject(project.title);
              }}
              className="px-5 py-2 bg-[#111111] hover:bg-black text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs active:scale-95"
            >
              <span>Solicitar Presupuesto</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
