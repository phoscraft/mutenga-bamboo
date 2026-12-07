
import type { AppProps } from 'next/app'
// Mantine's styles load before globals.css so Tailwind classes keep overriding them
import '@mantine/core/styles.css';
import '../styles/globals.css'
import { MantineProvider } from '@mantine/core';
import Header from '@/components/header';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
    <MantineProvider
        /** Put your mantine theme override here */
        theme={{}}
        forceColorScheme="light"
      >

      <Header/>
      <Component {...pageProps} />
      </MantineProvider>
    </>
  )
}

export default MyApp
