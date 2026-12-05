import { imageSizes, deviceSizes } from './sizes';

const EXPORT_FOLDER = process.env.nextImageExportOptimizer_exportFolderName || 'nextImageExportOptimizer';
const STORE_AS_WEBP = process.env.nextImageExportOptimizer_storePicturesInWEBP === undefined
    || process.env.nextImageExportOptimizer_storePicturesInWEBP === 'true';

const OPTIMISABLE = /^\/(?!\/)[^?#]*\.(?:png|jpe?g|webp|avif|gif)$/i;

const OPTIMISED_WIDTHS: number[] = Array.from(new Set([...imageSizes, ...deviceSizes])).sort((a, b) => a - b);

export const isOptimisable = (src: string): boolean => OPTIMISABLE.test(src);

const hasVariants = (src: string): boolean => process.env.NODE_ENV !== 'development' && isOptimisable(src);

const optimisedImageUrl = (src: string, width: number): string => {
    const slash = src.lastIndexOf('/');
    const file = src.slice(slash + 1);
    const dot = file.lastIndexOf('.');
    const extension = file.slice(dot + 1).toUpperCase();
    const variantExtension = STORE_AS_WEBP && extension !== 'AVIF' ? 'WEBP' : extension;

    return `${src.slice(0, slash + 1)}${EXPORT_FOLDER}/${file.slice(0, dot)}-opt-${width}.${variantExtension}`;
};

export const optimisedImageSrc = (src: string, width: number): string => {
    if (!hasVariants(src)) {
        return src;
    }

    return optimisedImageUrl(src, OPTIMISED_WIDTHS.find((w) => w >= width) ?? OPTIMISED_WIDTHS[OPTIMISED_WIDTHS.length - 1]);
};

export const optimisedSrcSet = (src: string, originalWidth?: number): string | undefined => {
    if (!hasVariants(src)) {
        return undefined;
    }

    const coveringIndex = originalWidth ? OPTIMISED_WIDTHS.findIndex((width) => width >= originalWidth) : -1;
    const widths = coveringIndex === -1 ? OPTIMISED_WIDTHS : OPTIMISED_WIDTHS.slice(0, coveringIndex + 1);

    return widths
        .map((width) => `${optimisedImageUrl(src, width)} ${originalWidth ? Math.min(width, originalWidth) : width}w`)
        .join(', ');
};
