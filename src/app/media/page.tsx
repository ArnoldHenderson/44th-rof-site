import ImageShowcase from "../components/image-showcase";
import images from "../../data/Media/images.json";

export default function Media() {
  return (
    <>
      <main className="site-main blurred-glow-bg grow p-4 font-noto">
        <div className="container mx-auto">
          <h1 className="mb-6 mt-6 text-3xl font-bold font-noto">
            44th RoF Media Gallery (WIP)
          </h1>
          <p className="mb-6 text-lg">
            Explore the media gallery from the 44th RoF. Here you&apos;ll find
            photos and videos capturing the highlights and memorable moments.
            Click on a picture to view it in a larger size.
          </p>
          <ImageShowcase images={images} className="mb-6" />
        </div>
      </main>
    </>
  );
}
