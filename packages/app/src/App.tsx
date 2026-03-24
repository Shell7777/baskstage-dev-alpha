import { createApp } from '@backstage/frontend-defaults';
import { createFrontendModule, microsoftAuthApiRef } from '@backstage/frontend-plugin-api'; // <--- Importante
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { navModule } from './modules/nav';
import { themesModule } from './modules/themes';
import rickAndMortyPlugin from '../../../plugins/plugin-ricky-and-morty/src';
import { SignInPageBlueprint } from '@backstage/plugin-app-react';
import rickAndMorty2Plugin from '@internal/backstage-plugin-rick-and-morty-2';
// ... tus otros imports
import { CustomSignInPage } from './components/CustomSignInPage'; // Importa el nuevo componente

const signInPage = SignInPageBlueprint.make({
  params: {
    loader: async () => props => <CustomSignInPage {...props} />,
  },
});

export default createApp({
  features: [
    catalogPlugin,
    navModule,
    themesModule,
    rickAndMortyPlugin,
    rickAndMorty2Plugin,
    createFrontendModule({
      pluginId: 'app',
      extensions: [signInPage],
    }),
  ],
});


/* const signInPage = SignInPageBlueprint.make({
  params: {
    loader: async () => props =>
    (
      <SignInPage
        {...props}
        auto
        providers={[{
          id: 'microsoft-auth-provider',
          title: 'Microsoft',
          message: 'Sign in using Microsoft',
          apiRef: microsoftAuthApiRef,
        }]}
      />
    ),
  },
});

export default createApp({
  features: [
    catalogPlugin,
    navModule,
    rickAndMortyPlugin,
    rickAndMorty2Plugin,
    createFrontendModule({
      pluginId: 'app',
      extensions: [signInPage],
    }),
  ],
});  */