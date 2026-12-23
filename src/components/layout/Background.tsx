export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="animate-grid bg-grid absolute inset-0 opacity-40" />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-violet/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-[380px] w-[480px] rounded-full bg-neon/10 blur-3xl" />
      <div className="noise absolute inset-0" />
    </div>
  )
}
