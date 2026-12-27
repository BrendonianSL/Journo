const Hero = () => {
    return (
        <section style={{
            backgroundImage: `url('https://seaofstarsgame.co/assets/dist/images/img-sos-sunset-xl.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }} className='h-[500px] flex flex-col justify-end gap-2 p-8 relative'>
            <h1 className='text-4xl font-bold text-white font-satoshi'>Sea Of Stars Review</h1>
            <p className='text-white font-satoshi w-[700px] text-balance'>A perfect homage to the classic JRPGs of the 90s, Sea of Stars is a game that is sure to please fans of the genre.</p>
        </section>
    )
}

export default Hero;