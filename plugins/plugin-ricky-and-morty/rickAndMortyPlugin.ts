import { coreServices, createBackendPlugin } from '@backstage/backend-plugin-api';
import { createRickAndMortyRouter } from './rickAndMortyRouter';

export default createBackendPlugin({
  pluginId: 'rick-and-morty',
  register(env) {
    env.registerInit({
      deps: {
        httpRouter: coreServices.httpRouter,
      },
      async init({ httpRouter }) {
        httpRouter.use(await createRickAndMortyRouter());
      },
    });
  },
});