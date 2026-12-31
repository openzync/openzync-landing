import { cn } from "../cn";
import "./marquee.css";

export interface LogoWallItem {
  name: string;
  href?: string;
  mono?: boolean;
}

export interface LogoWallProps {
  items: LogoWallItem[];
  className?: string;
}

function renderItem(item: LogoWallItem) {
  const content = (
    <span
      className={cn(
        "text-sm text-muted",
        item.mono ? "font-mono" : "font-sans",
      )}
    >
      {item.name}
    </span>
  );
  if (!item.href) return content;
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener"
      className="transition-colors hover:text-text"
    >
      {content}
    </a>
  );
}

export function LogoWall({ items, className }: LogoWallProps) {
  return (
    <div className={cn("logo-wall-viewport", className)}>
      {/* Duration lives in marquee.css (36s) — an inline style attribute cannot be CSP-hashed. */}
      <div className="logo-wall-track">
        <div className="logo-wall-group">
          {items.map((item) => (
            <span key={item.name}>{renderItem(item)}</span>
          ))}
        </div>
        <div className="logo-wall-group" aria-hidden="true">
          {items.map((item) => (
            <span key={item.name}>{renderItem(item)}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
