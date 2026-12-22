type ButtonProps = {
    children: React.ReactNode;
    tone?: "primary" | "outline" | "danger";
    onClick?: () => void;
    type?: "button" | "submit";
};

const toneClass = {
    primary: "bg-primary",
    outline: "border border-muted",
    danger: "bg-red-600",
};

export function Button ({ children, tone = "outline", onClick, type = "button"}: ButtonProps) {
    return (
        <button 
        type={type}
        onClick={onClick}
        className={`rounded-full px-3 py-1 text-sm ${toneClass[tone]}`}
        >
            {children}
        </button>
    );
}