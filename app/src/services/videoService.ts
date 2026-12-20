export function getYouTubeThumbnail(
  url: string,
  quality = "hqdefault",
): string | undefined {
  const regex =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  const videoId = match ? match[1] : null;

  if (!videoId) return undefined;

  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

// // Example usage:
// const thumbUrl = getYouTubeThumbnail("https://youtube.com");
// // Returns: "https://youtube.com"
