import { createFrontendModule } from '@backstage/frontend-plugin-api';
import { ThemeBlueprint } from '@backstage/plugin-app-react';
import {
  createUnifiedTheme,
  palettes,
  UnifiedThemeProvider,
} from '@backstage/theme';

const delfosLightTheme = createUnifiedTheme({
  palette: {
    ...palettes.light,
    navigation: {
      ...palettes.light.navigation,
      background: '#0057ff', // Color de la barra lateral (sidebar)
      indicator: '#005595',
      color: '#ffffffff',
      selectedColor: '#cdd6e9ff', // Color de la barra lateral (sidebar)
    },
    primary: {
      main: '#005595',
    },
  },
});

export const themeLightDelfos = ThemeBlueprint.make({
  params: {
    theme: {
      id: 'theme-light-delfos',
      title: 'Delfos Light',
      variant: 'light',
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={delfosLightTheme} themeName="delfos-light">
          {children}
        </UnifiedThemeProvider>
      ),
    },
  },
});

export const themesModule = createFrontendModule({
  pluginId: 'app',
  extensions: [themeLightDelfos],
});
