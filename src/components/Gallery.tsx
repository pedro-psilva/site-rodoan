import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    { src: '/images/rodoan-frota-banner.jpeg', alt: 'Frota Rodoan Banner' },
    { src: '/images/rodoan-frota1.jpg', alt: 'Frota Rodoan 1' },
    { src: '/images/rodoan-frota2.jpg', alt: 'Frota Rodoan 2' },
    { src: '/images/rodoan-frota3.jpg', alt: 'Frota Rodoan 3' },
    { src: '/images/rodoan-frota4.jpg', alt: 'Frota Rodoan 4' },
    { src: '/images/rodoan-frota5.jpg', alt: 'Frota Rodoan 5' },
    { src: '/images/rodoan-frota.jpg', alt: 'Frota Rodoan' },
    { src: '/images/rodoan-carga-trator.jpg', alt: 'Carga com Trator' },
    { src: '/images/rodoan1.jpeg', alt: 'Rodoan 1' },
    { src: '/images/rodoan2.jpeg', alt: 'Rodoan 2' },
    { src: '/images/rodoan3.jpeg', alt: 'Rodoan 3' },
    { src: '/images/rodoan4.jpeg', alt: 'Rodoan 4' },
    { src: '/images/rodoan5.jpeg', alt: 'Rodoan 5' },
    { src: '/images/rodoan6.jpeg', alt: 'Rodoan 6' },
    { src: '/images/rodoan7.jpeg', alt: 'Rodoan 7' },
    { src: '/images/rodoan8.jpeg', alt: 'Rodoan 8' },
    { src: '/images/rodoan9.jpeg', alt: 'Rodoan 9' },
    { src: '/images/rodoan10.jpeg', alt: 'Rodoan 10' },
    { src: '/images/rodoan11.jpeg', alt: 'Rodoan 11' },
    { src: '/images/rodoan12.jpeg', alt: 'Rodoan 12' },
    { src: '/images/rodoan13.jpeg', alt: 'Rodoan 13' },
    { src: '/images/rodoan14.jpeg', alt: 'Rodoan 14' },
    { src: '/images/rodoan17.jpg', alt: 'Rodoan 17' },
    { src: '/images/rodoan18.jpg', alt: 'Rodoan 18' },
    { src: '/images/rodoan19.jpg', alt: 'Rodoan 19' },
    { src: '/images/rodoan20.jpg', alt: 'Rodoan 20' },
    { src: '/images/rodoan21.jpg', alt: 'Rodoan 21' },
    { src: '/images/rodoan22.jpg', alt: 'Rodoan 22' },
    { src: '/images/rodoan23.jpg', alt: 'Rodoan 23' },
    { src: '/images/rodoan24.jpg', alt: 'Rodoan 24' },
    { src: '/images/rodoan25.jpg', alt: 'Rodoan 25' },
    { src: '/images/rodoan26.jpg', alt: 'Rodoan 26' },
    { src: '/images/rodoan27.jpg', alt: 'Rodoan 27' },
    { src: '/images/rodoan28.jpg', alt: 'Rodoan 28' },
    { src: '/images/rodoan29.jpg', alt: 'Rodoan 29' },
    { src: '/images/rodoan30.jpg', alt: 'Rodoan 30' },
    { src: '/images/rodoan31.jpg', alt: 'Rodoan 31' },
    { src: '/images/rodoan32.jpg', alt: 'Rodoan 32' },
    { src: '/images/rodoan33.jpg', alt: 'Rodoan 33' },
    { src: '/images/rodoan34.jpg', alt: 'Rodoan 34' },
    { src: '/images/rodoan35.jpg', alt: 'Rodoan 35' },
    { src: '/images/rodoan-imagens.jpeg', alt: 'Rodoan Imagens' },
    { src: '/images/rodoan-imagens1.jpeg', alt: 'Rodoan Imagens 1' },
    { src: '/images/rodoan-imagens2.jpeg', alt: 'Rodoan Imagens 2' },
    { src: '/images/rodoan-imagens3.jpeg', alt: 'Rodoan Imagens 3' }
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
    }
  };

  // Navegação por teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage !== null) {
        switch (e.key) {
          case 'Escape':
            closeModal();
            break;
          case 'ArrowRight':
            nextImage();
            break;
          case 'ArrowLeft':
            prevImage();
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <>
      <section className="py-20 bg-white" id="gallery">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nossa <span className="text-accent-500">Galeria</span>
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Conheça nossa frota e operações através de imagens que mostram a qualidade dos nossos serviços.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                onClick={() => openModal(index)}
              >
                <div className="aspect-square relative">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                      <p className="text-xs">Clique para ampliar</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Botão fechar */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-200"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Botões navegação */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-200"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-200"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Área clicável para fechar - toda a tela exceto a imagem */}
            <div 
              className="absolute inset-0 z-0"
              onClick={closeModal}
            />

            {/* Imagem */}
            <div 
              className="relative z-10 flex items-center justify-center p-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl"
                style={{ 
                  maxWidth: 'calc(100vw - 8rem)', 
                  maxHeight: 'calc(100vh - 8rem)' 
                }}
              />
              
              {/* Título da imagem */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
                <p className="text-sm opacity-80">{selectedImage + 1} de {images.length}</p>
              </div>
            </div>

            {/* Controles de teclado */}
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-white/60 text-sm text-center z-10">
              Use as setas do teclado ou clique nas setas para navegar
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
