interface ActionButtonsProps {
    onCancel: () => void;
    onSave: () => void;
}

function ActionButtons({ onCancel, onSave }: ActionButtonsProps) {
    return (
        <div className="flex gap-3">
            <button
                className="px-5 py-2 rounded-md text-sm font-medium cursor-pointer transition-all border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                onClick={onCancel}
            >
                Back
            </button>
            <button
                className="px-5 py-2 rounded-md text-sm font-medium cursor-pointer transition-all border border-blue-500 bg-blue-500 text-white hover:bg-blue-600 hover:border-blue-600"
                onClick={onSave}
            >
                Save
            </button>
        </div>
    );
}

export default ActionButtons;

