export function getProgressiveImageUrls(url: string) {
  if (!url) {
    return { placeholderSrc: "", fullSrc: "" };
  }

  // Only transform Cloudinary URLs; leave other URLs (like Dribbble) untouched
  if (url.includes("https://cloudinary.com") && url.includes("/upload/")) {
    const placeholderSrc = url.replace(
      "/upload/",
      "/upload/w_40,q_10,e_blur:800,f_auto/",
    );
    const fullSrc = url.replace("/upload/", "/upload/f_auto,q_auto,w_900/");
    return { placeholderSrc, fullSrc };
  }

  return { placeholderSrc: url, fullSrc: url };
}
