
import type { AppProps } from 'next/app'
import { Plus_Jakarta_Sans } from 'next/font/google'
// Mantine's layered styles; globals.css puts the mantine layer below Tailwind's
import '@mantine/core/styles.layer.css';
import '../styles/globals.css'
import { MantineProvider } from '@mantine/core';
import Header from '@/components/header';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' })
const fontStack = 'var(--font-jakarta), ui-sans-serif, system-ui, sans-serif'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
    {/* Define the font on <html> so Tailwind and Mantine (which read it at :root) both pick it up */}
    <style jsx global>{`
      html {
        --font-jakarta: ${jakarta.style.fontFamily};
      }
    `}</style>
    <MantineProvider
        theme={{
          fontFamily: fontStack,
          headings: { fontFamily: fontStack },
          primaryColor: 'green',
        }}
        forceColorScheme="light"
      >

      <Header/>
      <Component {...pageProps} />
      </MantineProvider>
    </>
  )
}

export default MyApp
