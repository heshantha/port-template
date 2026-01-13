import { ChevronUp, ChevronDown } from 'lucide-react';

interface PortTemplateHeaderProps {
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

function PortTemplateHeader({ isCollapsed, onToggleCollapse }: PortTemplateHeaderProps) {
    return (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <h2 className="text-base font-medium text-gray-700 m-0">Port Template</h2>
            <button
                className="bg-transparent border-none text-lg text-gray-500 cursor-pointer p-1 flex items-center justify-center transition-colors hover:text-gray-700"
                onClick={onToggleCollapse}
            >
                {isCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>
        </div>
    );
}

export default PortTemplateHeader;

