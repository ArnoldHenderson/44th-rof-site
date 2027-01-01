"use client";

import { useCallback, useId, useState } from "react";
import Image from "next/image";
import Modal from "./modal";

type ShowcaseImage = {
  url: string;
  title: string;
  description: string;
  width: number;
  height: number;
};

export default function ImageShowcase({
  images,
  className = "",
}: {
  images: ShowcaseImage[];
  className?: string;
}) {
  const [selectedImage, setSelectedImage] = useState<ShowcaseImage | null>(
    null,
  );
  const titleId = useId();
  const closeImage = useCallback(() => setSelectedImage(null), []);

  return (
    <div className={`container mx-auto ${className}`}>
      <div className="flex flex-wrap justify-center gap-4">
        {images.map((image) => (
          <div
            key={image.url}
            className="flex w-96 max-w-full flex-none flex-col rounded-lg border border-gray-300 bg-gray-100 p-6 shadow-lg dark:bg-gray-900"
          >
            <h3 className="mb-4 text-xl font-bold">
              <u>{image.title}</u>
            </h3>
            <button
              type="button"
              onClick={() => setSelectedImage(image)}
              aria-label={`View ${image.title} larger`}
              className="mb-4 cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Image
                src={image.url}
                alt={image.description}
                width={image.width}
                height={image.height}
                sizes="(max-width: 384px) 100vw, 336px"
                className="h-auto w-full rounded-lg"
              />
            </button>
            <p>{image.description}</p>
          </div>
        ))}
      </div>
      {selectedImage && (
        <Modal
          onClose={closeImage}
          titleId={titleId}
          closeLabel="Close image"
          size="large"
        >
          <h2 id={titleId} className="mb-4 pr-8 text-xl font-bold">
            {selectedImage.title}
          </h2>
          <Image
            src={selectedImage.url}
            alt={selectedImage.description}
            width={selectedImage.width}
            height={selectedImage.height}
            sizes="(max-width: 1280px) 100vw, 1232px"
            className="mx-auto max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
          />
          <p className="mt-4">{selectedImage.description}</p>
        </Modal>
      )}
    </div>
  );
}
