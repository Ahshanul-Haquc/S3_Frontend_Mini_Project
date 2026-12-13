import { Head, Html, Main, NextScript } from 'next/document';

// Custom HTML shell. Runs only on the server. Put <html lang>, fonts, meta tags here.
export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
