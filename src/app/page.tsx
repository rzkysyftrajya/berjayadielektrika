import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-grow text-center px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
      <div className="relative w-64 h-64 md:w-80 md:h-80 mb-8 rounded-full overflow-hidden shadow-2xl shadow-cyan-500/30 animate-pulse">
        <Image
          src="/maintance.jpg"
          alt="Maintenance"
          fill
          className="object-cover"
        />
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
        Sorry we are under maintenance
      </h1>
      <p className="text-lg text-slate-300 max-w-xl">
        We're working hard to bring you something amazing. Stay tuned!
      </p>
      <div className="mt-8 flex gap-2">
        <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
}
