
import type { AppProps } from 'next/app'
// Mantine's layered styles; globals.css puts the mantine layer below Tailwind's
import '@mantine/core/styles.layer.css';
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
