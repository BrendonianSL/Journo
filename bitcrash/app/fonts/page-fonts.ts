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

export { satoshi }