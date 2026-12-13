import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Provider } from 'react-redux';
import { AuthInitializer } from '@/components/auth/AuthInitializer';
import { Layout } from '@/components/Layout/Layout';
import { store } from '@/store';
import '@/styles/globals.css';

// _app.tsx wraps EVERY page: global CSS, Redux Provider and the shared layout live here.
export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Head>
        <title>Event Tracker</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <AuthInitializer />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}
