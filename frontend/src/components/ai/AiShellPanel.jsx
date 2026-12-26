export default function AiShellPanel({ children, className = "" }) {
  return (
    <div
      className={`rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.24)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}
