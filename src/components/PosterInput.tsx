import { useId } from "react";
import { readPoster } from "../utils/image";
import { Button } from "./Button";

type PosterInputProps = {
  value?: string;
  onChange: (value?: string) => void;
};

export function PosterInput({ value, onChange }: PosterInputProps) {
  const inputId = useId();

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      alert("Please choose an image up to 2MB.");
      return;
    }
    try {
      onChange(await readPoster(file));
    } catch {
      alert("Could not read this image.");
    }
  };

  return (
    <div className="flex w-48 flex-col gap-2">
      <label
        htmlFor={inputId}
        className="flex h-72 w-48 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed border-muted bg-background text-sm text-muted"
      >
        {value ? (
          <img src={value} alt="Poster preview" className="h-full w-full object-cover" />
        ) : (
          <>
            <span className="text-2xl">🖼</span>
            <span>Upload Poster</span>
            <span className="text-xs">JPG, PNG (Max. 2MB)</span>
          </>
        )}
      </label>
      <input
        id={inputId}
        type="file"
        accept="image/png,image/jpeg"
        className="peer sr-only"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {value && (
        <>
          <label htmlFor={inputId} className="cursor-pointer rounded-full border border-muted px-3 py-1 text-center text-sm">
            Change Poster
          </label>
          <Button tone="danger" onClick={() => onChange(undefined)}>Remove Poster</Button>
        </>
      )}
    </div>
  );
}