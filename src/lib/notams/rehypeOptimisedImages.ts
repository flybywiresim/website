import path from 'path';
import sharp from 'sharp';
import { isOptimisable, optimisedSrcSet } from '../images/optimised';

interface HastNode {
    type: string;
    tagName?: string;
    properties?: Record<string, unknown>;
    children?: HastNode[];
}

const ARTICLE_SIZES = '(min-width: 880px) 812px, 100vw';

const findImages = (node: HastNode): HastNode[] => [
    ...(node.type === 'element' && node.tagName === 'img' ? [node] : []),
    ...(node.children ?? []).flatMap(findImages),
];

const imageSize = async (src: string) => {
    try {
        const { width, height } = (await sharp(path.join(process.cwd(), 'public', decodeURI(src))).metadata()).autoOrient;
        return width && height ? { width, height } : undefined;
    } catch {
        return undefined;
    }
};

const rehypeOptimisedImages = () => async (tree: HastNode) => {
    await Promise.all(findImages(tree).map(async ({ properties }) => {
        const src = properties?.src;
        if (!properties || typeof src !== 'string' || !isOptimisable(src)) return;

        const size = await imageSize(src);
        if (size && properties.width === undefined && properties.height === undefined) {
            properties.width = size.width;
            properties.height = size.height;
        }

        const srcSet = optimisedSrcSet(src, size?.width);
        if (srcSet) {
            properties.srcSet = srcSet;
            properties.sizes = ARTICLE_SIZES;
        }
        properties.loading = 'lazy';
        properties.decoding = 'async';
    }));
};

export default rehypeOptimisedImages;
