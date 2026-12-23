export function ProgressBar({ value }: { value: number }) {
    return (
        <div className="flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-muted/30">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${value}%` }}/>
            </div>
            <span className="w-10 text-right text-sm">{value}%</span>
        </div>
    );
}