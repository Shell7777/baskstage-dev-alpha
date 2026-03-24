import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';

import { rootRouteRef } from './routes';

export const page = PageBlueprint.make({
  params: {
    path: '/rick-and-morty-2',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/ExampleComponent').then(m =>
        <m.ExampleComponent />,
      ),
  },
});

export const rickAndMorty2Plugin = createFrontendPlugin({
  pluginId: 'rick-and-morty-2',
  extensions: [page],
  routes: {
    root: rootRouteRef,
  }
});
