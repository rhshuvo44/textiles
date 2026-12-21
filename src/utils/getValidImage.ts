

import { StaticImageData } from "next/image";


export function getValidImage(
    image: string | StaticImageData | (string | StaticImageData)[],
    width: number = 400,
    height: number = 400,
    label: string = "No Image"
): string | StaticImageData {
    // Inline SVG fallback keeps missing images local and independent of any
    // third-party placeholder service.
    const PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#4b5563">${label.replace(/[<>&"]/g, "")}</text></svg>`
    )}`;

    if (!image) return PLACEHOLDER;
    if (Array.isArray(image)) return image.length ? image[0] : PLACEHOLDER;
    return image;
}
