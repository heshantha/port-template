import type { PortItem as PortItemType } from './types';
import PortItemControls from './PortItemControls';

interface PortItemProps {
    item: PortItemType;
    index: number;
    siblings: PortItemType[];
    level: number;
    maxDepth: number;
    activeItemId: number | null;
    inputRef: (el: HTMLInputElement | null) => void;
    onUpdateValue: (id: number, value: string) => void;
    onToggleReadOnly: (id: number) => void;
    onDelete: (id: number) => void;
    onAddChild: (parentId: number) => void;
    onSetActive: (id: number | null) => void;
}

function PortItem({
    item,
    index,
    siblings,
    level,
    maxDepth,
    activeItemId,
    inputRef,
    onUpdateValue,
    onToggleReadOnly,
    onDelete,
    onAddChild,
    onSetActive,
}: PortItemProps) {
    const isLast = index === siblings.length - 1;
    const hasChildren = item.children && item.children.length > 0;
    const canAddChild = level < maxDepth;
    const isFirstSibling = index === 0;
    const isActive = activeItemId === item.id;

    return (
        <div className="relative">
            <div className="flex items-center gap-0 relative" style={{ height: '60px' }}>
                <div className="relative w-[40px] h-full shrink-0" style={{ marginLeft: `${level * 40}px` }}>
                    {!isFirstSibling && (
                        <div className="absolute left-[8px] top-0 w-[2px] h-[30px] bg-gray-300"></div>
                    )}
                    
                    {!isLast && (
                        <div 
                            className="absolute left-[8px] top-[30px] w-[2px] bg-gray-300" 
                            style={{ height: 'calc(100% - 30px)' }}
                        />
                    )}
                    
                    <div className="absolute left-[8px] top-[30px] w-[32px] h-[2px] bg-gray-300"></div>
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    className={`flex-1 min-w-[120px] px-3 py-2.5 border border-gray-300 max-w-[200px] rounded-md text-sm text-gray-700 transition-all focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 placeholder:text-gray-400 ${
                        item.readOnly ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
                    }`}
                    value={item.value}
                    onChange={(e) => onUpdateValue(item.id, e.target.value)}
                    placeholder="Item name"
                    readOnly={item.readOnly}
                    onClick={() => onSetActive(item.id)}
                    onFocus={() => onSetActive(item.id)}
                    onBlur={(e) => {
                        const parentDiv = e.currentTarget.parentElement;
                        setTimeout(() => {
                            const activeEl = document.activeElement;
                            if (parentDiv && activeEl && !parentDiv.contains(activeEl)) {
                                onSetActive(null);
                            }
                        }, 200);
                    }}
                />
                
                {isActive && (
                    <PortItemControls
                        readOnly={item.readOnly}
                        canAddChild={canAddChild}
                        onToggleReadOnly={() => onToggleReadOnly(item.id)}
                        onDelete={() => onDelete(item.id)}
                        onAddChild={() => onAddChild(item.id)}
                    />
                )}
            </div>
            
            {hasChildren && (
                <div className="relative" style={{ marginLeft: '0px' }}>
                    <div 
                        className="absolute w-[2px] bg-gray-300" 
                        style={{ 
                            left: `${(level + 1) * 40 + 8}px`,
                            top: '-11px',
                            height: 'calc(100% + -17px)'
                        }}
                    />
                    {item.children!.map((child, childIndex) => (
                        <PortItem
                            key={child.id}
                            item={child}
                            index={childIndex}
                            siblings={item.children!}
                            level={level + 1}
                            maxDepth={maxDepth}
                            activeItemId={activeItemId}
                            inputRef={inputRef}
                            onUpdateValue={onUpdateValue}
                            onToggleReadOnly={onToggleReadOnly}
                            onDelete={onDelete}
                            onAddChild={onAddChild}
                            onSetActive={onSetActive}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default PortItem;

