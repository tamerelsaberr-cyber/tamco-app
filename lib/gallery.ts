export function getCategoryImages(slug: string, allFiles: string[]) {
  const folderMap: Record<string, string> = {
    "bedrooms": "bedrooms",
    "dining-rooms": "dining-rooms",
    "office-furniture": "office",
    "living-rooms": "living-rooms",
    "kitchens": "kitchens",
    "kids": "kids",
  };
  const folder = folderMap[slug] || slug;

  if (!allFiles || allFiles.length === 0) return [];

  return allFiles.map((file) => {
    const name = file.replace(/\.(jpg|png|jpeg|webp)$/i, "").replace(/-/g, " ");
    return {
      code: file,
      name: name,
      image: `/images/${folder}/${file}`,
    };
  });
}

export function getCategory(slug: string) {
  return { name: slug };
}
