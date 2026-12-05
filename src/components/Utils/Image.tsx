import { forwardRef } from 'react';
import ExportedImage, { ExportedImageProps } from 'next-image-export-optimizer';

const Image = forwardRef<HTMLImageElement, ExportedImageProps>(({ placeholder = 'empty', unoptimized, ...props }, ref) => (
    <ExportedImage
        ref={ref}
        placeholder={placeholder}
        unoptimized={unoptimized || process.env.NODE_ENV === 'development'}
        {...props}
    />
));

Image.displayName = 'Image';

export default Image;
