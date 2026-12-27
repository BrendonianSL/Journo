'use client';

const HERO_IMAGE_URL = 'https://seaofstarsgame.co/assets/dist/images/img-sos-sunset-xl.jpg';

/** 
 * * There Is Several Important Things To Note About The Styles Of This Component.
 * * 1. (image: --hero-image) is a prefix that stops tailwind from assuming it's a color. It generates it as an image.
 * * 2. The element creates a variable that can be used to set the background image. It needs React.CSSProperties because
 * * it's a css variable and not a property.
 * 
 *  */ 
const Hero = () => {
    return (
        <section
            style={{ '--hero-image': `url('${HERO_IMAGE_URL}')` } as React.CSSProperties}
            className='group relative isolate flex h-125 flex-col justify-end overflow-hidden lg:hover:cursor-pointer
                before:absolute before:inset-0 before:-z-10 before:bg-(image:--hero-image) before:bg-cover before:bg-center before:bg-no-repeat
                before:transition-transform before:duration-200 hover:before:scale-103'
        >
            <div className='border-t border-neutral-100/30 bg-neutral-800/60 p-7 transition duration-200 ease-in-out group-hover:backdrop-blur-xs'>
                <h1 className='heading'>Sea Of Stars Review</h1>
                <p className='mt-2 max-w-175 font-satoshi text-balance text-white'>
                    A perfect homage to the classic JRPGs of the 90s, Sea of Stars is a game that is sure to please fans of the genre.
                </p>
            </div>
        </section>
    );
};

export default Hero;
