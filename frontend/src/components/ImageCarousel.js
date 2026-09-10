"use client"

import Image from "next/image"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { useState } from "react"

export default function ImageCarousel({ images }) {
    const [currentIndex, setCurrentIndex] = useState(0)

    const showPrevious = () => {
        setCurrentIndex((index) => (index - 1 + images.length) % images.length)
    }

    const showNext = () => {
        setCurrentIndex((index) => (index + 1) % images.length)
    }

    return (
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/20 sm:aspect-[16/10]">
            <Image
                key={currentIndex}
                className="object-cover"
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={currentIndex === 0}
            />

            <button
                type="button"
                onClick={showPrevious}
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Imagem anterior"
            >
                <FiChevronLeft size={24} />
            </button>

            <button
                type="button"
                onClick={showNext}
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Próxima imagem"
            >
                <FiChevronRight size={24} />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2" aria-label="Selecionar imagem">
                {images.map((image, index) => (
                    <button
                        key={`${image.alt}-${index}`}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        className={`size-2.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
                        aria-label={`Ir para imagem ${index + 1}`}
                        aria-current={index === currentIndex ? "true" : undefined}
                    />
                ))}
            </div>
        </div>
    )
}