import { Link } from '@remix-run/react';

interface TableOfContentsItem {
  permissions: string;
  icon: string;
  name: string;
  description: string;
  onClick?: () => void;
  href?: string;
}

interface TableOfContentsProps {
  title?: string;
  items: TableOfContentsItem[];
  className?: string;
}

export default function TableOfContents({ 
  items, 
  className = "" 
}: TableOfContentsProps) {
  const handleClick = (item: TableOfContentsItem) => {
    if (item.href) {
      window.location.href = item.href;
    } else if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <div className={`border border-green-400/30 p-4 bg-black/50 ${className}`}>
      <div className="text-sm font-mono">
        <div className="text-gray-400 mb-2">total {items.length}</div>
        <div className="space-y-1">
          {items.map((item, index) => (
            item.href !== undefined ? (
                <Link to={item.href} key={index}>
                <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr] items-center hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors">
                    <div className="grid grid-cols-[80px_140px] gap-2">
                        <span className="text-blue-400">{item.permissions}</span>
                        <span className="text-green-400">{item.icon} {item.name}</span>
                    </div>
                    <span className="text-gray-400">{item.description}</span>
                </div>
            </Link>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr] items-center hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" key={index} onClick={() => handleClick(item)}>
                <div className="grid grid-cols-[80px_140px] gap-2">
                    <span className="text-blue-400">{item.permissions}</span>
                    <span className="text-green-400">{item.icon} {item.name}</span>
                </div>
                <span className="text-gray-400">{item.description}</span>
            </div>
          )))}
        </div>
        <div className="mt-4 text-xs text-gray-500">
          Use <span className="text-blue-400">cat [file]</span> or <span className="text-blue-400">ls [directory]</span> to explore
        </div>
      </div>
    </div>
  );
} 