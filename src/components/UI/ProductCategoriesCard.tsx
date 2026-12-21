import { getValidImage } from "@/utils/getValidImage";
import { slugify } from "@/utils/slugify";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

const ProductCategoriesCard = ({
  title,
  photo,
  subCategory,
}: {
  title: string;
  photo: string | StaticImageData;
  subCategory?: {
    title: string;
    photo: (string | StaticImageData)[];
    description?: string;
  }[];
}) => {
  const slug = slugify(title);

  return (
    <Link
      href={`/gallery/${slug}/`}
      aria-label={`View ${title} gallery`}
      className="group relative block overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2"
      data-aos="fade-up"
    >
      <Image
        src={getValidImage(photo, 400, 400, title)}
        alt={title}
        width={400}
        height={400}
        className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-300"
      />

      {/* Overlay is always visible on touch screens, hover on desktop. */}
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white px-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="card-actions justify-center mt-2 flex flex-wrap gap-2">
          {subCategory?.map((subCat, index) => (
            <div key={index} className="badge">
              {subCat.title}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ProductCategoriesCard;
