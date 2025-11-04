interface SecondaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function SecondaryButton({ children, onClick, className = '' }: SecondaryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-8 py-3 bg-white text-[#450693] rounded-2xl border-2 border-[#8C00FF]/30 hover:bg-[#8C00FF]/5 transition-all duration-300 ${className}`}
    >
      {children}
    </button>
  );
}
