import {
  createFrontendPlugin,
  PageBlueprint,
  coreExtensionData,
} from '@backstage/frontend-plugin-api';
import React from 'react';
import { MyRickAndMortyComponent } from './MyComponent';

// Definición de la página
const rickAndMortyPage = PageBlueprint.make({
  namespace: 'rick-and-morty',
  name: 'rick-and-morty-page',
  params: {
    path: '/rick-and-morty',
  },
  *factory() {
    yield coreExtensionData.routePath(this.params.path);
    yield coreExtensionData.reactElement(
      React.createElement(MyRickAndMortyComponent)
    );
  },
});

export default createFrontendPlugin({
  id: 'rick-and-morty',
  extensions: [rickAndMortyPage],
});
