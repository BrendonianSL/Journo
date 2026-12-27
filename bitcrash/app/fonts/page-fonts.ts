import localFont from 'next/font/local';

// File Is Responsible For Holding All The Fonts For The Project 
const satoshi = localFont({
    src: [
    {
      path: './Satoshi/Satoshi-Light.otf',
      style: 'normal',
      weight: '300',
    },
    {
      path: './Satoshi/Satoshi-Regular.otf',
      style: 'normal',
      weight: '400',
    },
    {
      path: './Satoshi/Satoshi-Medium.otf',
      style: 'normal',
      weight: '500',
    },
    {
      path: './Satoshi/Satoshi-Bold.otf',
      style: 'normal',
      weight: '700',
    },
    {
      path: './Satoshi/Satoshi-Black.otf',
      style: 'normal',
      weight: '900',
    }
  ],
    variable: '--font-satoshi',
    }
)

const outfit = localFont({
  src: [
    {
      path: './Outfit/Outfit-Light.otf',
      style: 'normal',
      weight: '300',
    },
    {
      path: './Outfit/Outfit-Regular.otf',
      style: 'normal',
      weight: '400',
    },
    {
      path: './Outfit/Outfit-Medium.otf',
      style: 'normal',
      weight: '500',
    },
    {
      path: './Outfit/Outfit-Semibold.otf',
      style: 'normal',
      weight: '600',
    },
    {
      path: './Outfit/Outfit-Bold.otf',
      style: 'normal',
      weight: '700',
    },
    {
      path: './Outfit/Outfit-ExtraBold.otf',
      style: 'normal',
      weight: '800',
    },
    {
      path: './Outfit/Outfit-Black.otf',
      style: 'normal',
      weight: '900',
    }
  ],
  variable: '--font-outfit',
})

const tanker = localFont({
  src: [
    {
      path: './Tanker/Tanker-Regular.otf',
      style: 'normal',
      weight: '400',
    }
  ],
  variable: '--font-tanker',
})

export { satoshi, outfit, tanker }