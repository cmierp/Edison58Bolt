const RegistrationSection = () => {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center px-6 py-20">
      <div className="absolute inset-0 bg-gradient-radial from-amber-950/10 via-black to-black" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl w-full text-center flex-grow flex items-center justify-center">
        <div>
          <div className="mb-8">
            <div className="text-6xl md:text-9xl font-extralight tracking-tighter mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
                EDISON
              </span>
              <span className="text-white"> 58</span>
            </div>
          </div>

          <p className="text-zinc-500 text-sm md:text-base tracking-wider font-light mb-8">
            El secreto mejor guardado de México
          </p>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extralight tracking-tight mb-8">
            <span className="text-amber-400">PRÓXIMAMENTE</span>
          </h2>

          <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mx-auto" />
        </div>
      </div>

      <div className="relative text-center mt-auto pt-12">
        <p className="text-zinc-400 text-base font-light mb-3">
          Para más información, contáctanos:
        </p>
        <a
          href="mailto:contacto@edison58.com"
          className="text-amber-400 text-xl md:text-2xl font-light hover:text-amber-300 transition-colors duration-300 tracking-wide"
        >
          contacto@edison58.com
        </a>
      </div>
    </section>
  );
};

export default RegistrationSection;
