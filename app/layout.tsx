import '@mantine/core/styles.css';

import React from 'react';
import { Provider } from 'jotai';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import { theme } from '../theme';

export const metadata = {
  title: 'AirportSearch 1.0',
  description: 'Your global gateway to airport data!',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <Provider>
          <MantineProvider theme={theme}>
            <Header />
            {children}
            <Footer />
          </MantineProvider>
        </Provider>
      </body>
    </html>
  );
}
