import { Button } from "./Button";

type PageHeaderProps = {
  title: string;
  onBack: () => void;
  children?: React.ReactNode;
};

export function PageHeader({ title, onBack, children }: PageHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Button onClick={onBack}>←</Button>
      <h1 className="text-xl font-bold">{title}</h1>
      <div className="ml-auto">{children}</div>
    </div>
  );
}