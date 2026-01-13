import { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import type { PortItem as PortItemType } from './types';
import PortTemplateHeader from './PortTemplateHeader';
import PortItem from './PortItem';
import ActionButtons from './ActionButtons';

function PortTemplate() {
    const [items, setItems] = useState<PortItemType[]>([]);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeItemId, setActiveItemId] = useState<number | null>(null);
    const inputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});
    const maxDepth = 4;

    useEffect(() => {
        if (activeItemId && inputRefs.current[activeItemId]) {
            inputRefs.current[activeItemId]?.focus();
        }
    }, [activeItemId]);

    const addItem = () => {
        const newItem: PortItemType = {
            id: Date.now(),
            value: '',
            readOnly: false,
            children: [],
        };
        setItems([...items, newItem]);
        setActiveItemId(newItem.id);
    };

    const addNestedItem = (parentId: number) => {
        const newItem: PortItemType = {
            id: Date.now(),
            value: '',
            readOnly: false,
            children: [],
        };
        
        const addChildToItem = (items: PortItemType[]): PortItemType[] => {
            return items.map(item => {
                if (item.id === parentId) {
                    return {
                        ...item,
                        children: [...(item.children || []), newItem]
                    };
                }
                if (item.children && item.children.length > 0) {
                    return {
                        ...item,
                        children: addChildToItem(item.children)
                    };
                }
                return item;
            });
        };
        
        setItems(addChildToItem(items));
        setActiveItemId(newItem.id);
    };

    const deleteItem = (id: number) => {
        const removeItem = (items: PortItemType[]): PortItemType[] => {
            return items.filter(item => item.id !== id).map(item => ({
                ...item,
                children: item.children ? removeItem(item.children) : []
            }));
        };
        setItems(removeItem(items));
    };

    const updateItemValue = (id: number, value: string) => {
        const updateValue = (items: PortItemType[]): PortItemType[] => {
            return items.map(item => {
                if (item.id === id) {
                    return { ...item, value };
                }
                if (item.children && item.children.length > 0) {
                    return {
                        ...item,
                        children: updateValue(item.children)
                    };
                }
                return item;
            });
        };
        setItems(updateValue(items));
    };

    const toggleReadOnly = (id: number) => {
        const toggleItem = (items: PortItemType[]): PortItemType[] => {
            return items.map(item => {
                if (item.id === id) {
                    return { ...item, readOnly: !item.readOnly };
                }
                if (item.children && item.children.length > 0) {
                    return {
                        ...item,
                        children: toggleItem(item.children)
                    };
                }
                return item;
            });
        };
        setItems(toggleItem(items));
    };

    const handleSave = () => {
        const jsonData = JSON.stringify(items, null, 2);
        const blob = new Blob([jsonData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `port-template-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleCancel = () => {
        setItems([]);
    };

    return (
        <div className="w-full max-w-[800px] mx-auto bg-white rounded-lg shadow-md">
            <PortTemplateHeader 
                isCollapsed={isCollapsed} 
                onToggleCollapse={() => setIsCollapsed(!isCollapsed)} 
            />

            {!isCollapsed && (
                <div className="p-5">
                    <div className="flex items-center justify-between mb-5">
                        <button
                            className="w-10 h-10 border-2 border-dashed border-gray-300 rounded-md bg-white text-gray-500 cursor-pointer flex items-center justify-center transition-all hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50"
                            onClick={addItem}
                        >
                            <Plus size={22} />
                        </button>
                        <ActionButtons onCancel={handleCancel} onSave={handleSave} />
                    </div>

                    {items.length > 0 && (
                        <div className="flex flex-col relative">
                            {items.length > 1 && (
                                <div 
                                    className="absolute w-[2px] bg-gray-300" 
                                    style={{ 
                                        left: '8px',
                                        top: '30px',
                                        height: `calc(100% - ${60}px)`
                                    }}
                                />
                            )}
                            {items.map((item, index) => (
                                <PortItem
                                    key={item.id}
                                    item={item}
                                    index={index}
                                    siblings={items}
                                    level={0}
                                    maxDepth={maxDepth}
                                    activeItemId={activeItemId}
                                    inputRef={(el) => { inputRefs.current[item.id] = el; }}
                                    onUpdateValue={updateItemValue}
                                    onToggleReadOnly={toggleReadOnly}
                                    onDelete={deleteItem}
                                    onAddChild={addNestedItem}
                                    onSetActive={setActiveItemId}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default PortTemplate;
