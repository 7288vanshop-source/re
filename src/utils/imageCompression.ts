export interface CompressedMediaPayload {
  fileName: string;
  mimeType: 'image/jpeg' | 'image/webp' | 'image/png';
  dataUrl: string;
  sizeBytes: number;
}

/**
 * Compresses an uploaded image file via Canvas so it stays comfortably under
 * Firestore document limits (target <= 250KB, hard cap 420KB).
 */
export async function compressProjectImage(file: File): Promise<CompressedMediaPayload> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not read the selected image file.'));
      image.src = bitmapUrl;
    });

    const maxDimension = 1280;
    let width = img.naturalWidth;
    let height = img.naturalHeight;

    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing context unavailable in this browser.');
    }

    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.82;
    let dataUrl = canvas.toDataURL('image/jpeg', quality);

    while (dataUrl.length > 380000 && quality > 0.42) {
      quality -= 0.1;
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    if (dataUrl.length > 440000) {
      throw new Error('Image remains too large after compression. Please select a smaller file.');
    }

    return {
      fileName: file.name.slice(0, 160),
      mimeType: 'image/jpeg',
      dataUrl,
      sizeBytes: dataUrl.length,
    };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}
