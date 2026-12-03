export interface GalleryImage {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "professional-portrait",
    title: "Professional Portrait",
    category: "Professional",
    src: "images/profile/profile.jpg",
    alt: "Professional portrait in formal attire",
  },
];
