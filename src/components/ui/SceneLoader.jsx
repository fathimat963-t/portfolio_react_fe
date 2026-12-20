export default function SceneLoader({ label = 'Initializing 3D Scene...' }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-2 border-violet-500/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-400 border-r-sky-400 animate-spin" />
        <div className="absolute inset-2.5 rounded-full bg-gradient-to-tr from-violet-600/25 to-blue-500/25 blur-sm" />
      </div>
      <span className="text-xs font-mono tracking-[0.16em] uppercase text-slate-400">
        {label}
      </span>
    </div>
  )
}
