function Loader({ label = "Cargando opciones para ti..." }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-2 border-brand-300/20" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand-500" />
      </div>
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  );
}

export default Loader;
