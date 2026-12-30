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
          <ImageShowcase images={images} />
        </div>
      </main>
    </>
  );
}
