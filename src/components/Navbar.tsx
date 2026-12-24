import { Button } from "./Button";
import { SearchBar } from "./SearchBar";

type NavbarProps = {
    search: string;
    onSearch: (value: string) => void;
    onAddNew: () => void;
};

export function Navbar({ search, onSearch, onAddNew }: NavbarProps) {
    return (
        <header className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
                <img src="../public/tv-icon.png " alt="" className="h-20 w-20"/>
                <h1 className="text-xl font-bold">MyWatchList</h1>
            </div>
            <div className="flex flex-1 justify-end">
                <SearchBar value={search} onChange={onSearch}/>
            </div>
            <Button tone="primary" onClick={onAddNew}>+ Add New</Button>
        </header>
    );
}