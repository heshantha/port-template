import { Plus, Trash2 } from 'lucide-react';

interface PortItemControlsProps {
    readOnly: boolean;
    canAddChild: boolean;
    onToggleReadOnly: () => void;
    onDelete: () => void;
    onAddChild: () => void;
}

function PortItemControls({ 
    readOnly, 
    canAddChild, 
    onToggleReadOnly, 
    onDelete, 
    onAddChild 
}: PortItemControlsProps) {
    return (
        <div className="flex items-center gap-3 shrink-0 ml-auto transition-all duration-200 ease-in-out">
            <div className="flex items-center gap-3 shrink-0 bg-gray-100 rounded-md p-2">
                <span className="text-[13px] text-gray-500 whitespace-nowrap">Read only</span>
                <label className="relative inline-block w-[42px] h-6 cursor-pointer">
                    <input
                        type="checkbox"
                        className="opacity-0 w-0 h-0 peer"
                        checked={readOnly}
                        onChange={onToggleReadOnly}
                    />
                    <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all duration-300 rounded-full before:absolute before:content-[''] before:h-[18px] before:w-[18px] before:left-[3px] before:bottom-[3px] before:bg-white before:transition-all before:duration-300 before:rounded-full peer-checked:bg-blue-500 peer-checked:before:translate-x-[18px] peer-focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"></span>
                </label>

                <Trash2 
                    className="cursor-pointer hover:text-red-600 transition-colors" 
                    onClick={onDelete} 
                    size={16} 
                />
            </div>

            {canAddChild && (
                <button
                    className="w-8 h-8 border border-gray-300 bg-white border-dashed rounded-md cursor-pointer flex items-center justify-center transition-all text-gray-700 shrink-0 hover:bg-blue-50 hover:text-blue-600 hover:border-gray-400"
                    onClick={onAddChild}
                    title="Add child"
                >
                    <Plus size={16} />
                </button>
            )}
        </div>
    );
}

export default PortItemControls;

