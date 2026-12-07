'use strict';

const { imageSizes, deviceSizes } = require('./src/lib/images/sizes');

module.exports = {
    output: 'export',
    trailingSlash: true,
    images: { loader: 'custom', imageSizes, deviceSizes },
    transpilePackages: ['next-image-export-optimizer'],
    env: {
        nextImageExportOptimizer_imageFolderPath: 'public',
        nextImageExportOptimizer_exportFolderPath: 'out',
        nextImageExportOptimizer_quality: '75',
        nextImageExportOptimizer_storePicturesInWEBP: 'true',
        nextImageExportOptimizer_generateAndUseBlurImages: 'false',
    },
    experimental: { staticGenerationMaxConcurrency: 1 },
};
