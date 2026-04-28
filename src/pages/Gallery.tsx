import { useState } from 'react';
import { Card } from '@/components/Card';
import { Modal } from '@/components/Modal';
import { CORTES, type Corte } from '@/features/gallery/types';

export function Gallery() {
  const [selectedCorte, setSelectedCorte] = useState<Corte | null>(null);

  const openModal = (corte: Corte) => setSelectedCorte(corte);
  const closeModal = () => setSelectedCorte(null);

  return (
    <div className="min-h-screen pt-20 pb-28 md:pb-0">
      {/* Header */}
      <section className="relative py-16 px-6 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <span className="inline-block text-amber-400 text-sm font-medium tracking-[0.3em] mb-4 uppercase">
           -Portafolio-
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">NUESTROS</span>{' '}
            <span className="text-amber-400">CORTES</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Cada corte es una obra de arte. Toca una imagen para ver los detalles.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-64">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {CORTES.map((corte, index) => (
              <div
                key={corte.id}
                className="animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card
                  image={corte.imagen}
                  title={corte.nombre}
                  description={corte.descripcion}
                  className="h-full"
                  onClick={() => openModal(corte)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-zinc-900/50 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Listo para tu siguiente corte?
          </h2>
          <p className="text-zinc-400 mb-8">
            Reserve su cita y luzca con estilo.
          </p>
          <a
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-black font-semibold rounded-xl hover:bg-amber-400 transition-colors"
          >
            RESERVAR AHORA
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Modal - Diseño mejorado */}
      <Modal isOpen={!!selectedCorte} onClose={closeModal}>
        {selectedCorte && (
          <div className="relative">
            {/* Imagen con overlay */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={selectedCorte.imagen}
                alt={selectedCorte.nombre}
                className="h-full w-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              
              {/* Badge del corte */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full">
                  CORTE
                </span>
              </div>
            </div>
            
            {/* Info con fondo degradado */}
            <div className="relative -mt-16 p-6 pt-4 bg-zinc-900">
              {/* Título estilizado */}
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {selectedCorte.nombre}
              </h2>
              
              {selectedCorte.descripcion && (
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  {selectedCorte.descripcion}
                </p>
              )}
              
              {/* Botones de acción */}
              <div className="flex flex-col gap-3">
                <a
                  href="/booking"
                  onClick={closeModal}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-black font-semibold rounded-xl hover:bg-amber-400 transition-colors"
                >
                  RESERVAR ESTE CORTE
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <button
                  onClick={closeModal}
                  className="w-full py-3 border border-zinc-700 text-white font-medium rounded-xl hover:bg-zinc-800 transition-colors"
                >
                  CERRAR
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}