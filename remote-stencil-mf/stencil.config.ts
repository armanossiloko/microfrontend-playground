import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'stencilmfe',
  outputTargets: [
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
      minify: false,
    },
  ],
};
