type SearchBarProps = {
    value: string;
    onChange: (value: string) => void;
};

export function SearchBar({value, onChange}: SearchBarProps) {
    return (
        <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search watchlist..."
            className="rounded-lg bg-surface px-3 py-2 text-text"
        />
    );
}