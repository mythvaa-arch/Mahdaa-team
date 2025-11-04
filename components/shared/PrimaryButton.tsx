interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function PrimaryButton({ children, onClick, className = '' }: PrimaryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-8 py-3 bg-gradient-to-r from-[#8C00FF] to-[#450693] text-white rounded-2xl hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl ${className}`}
    >
      {children}
    </button>
  );
}
