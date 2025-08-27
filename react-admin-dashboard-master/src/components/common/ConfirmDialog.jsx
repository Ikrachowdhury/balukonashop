// components/ConfirmDialog.jsx
import { Dialog } from '@headlessui/react';
import { Fragment } from 'react';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, }) => {
  return (
    <Dialog open={isOpen} onClose={() => {}} as={Fragment}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <Dialog.Panel className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
          <Dialog.Title className="text-xl font-semibold text-gray-800 mb-2">
            {title || 'Are you sure?'}
          </Dialog.Title>
          <div className="text-gray-600 mb-6">
            {message || 'Do you really want to perform this action?'}
          </div>

          <div className="flex justify-end gap-3">
            <button
              className="bg-white hover:bg-red-400 text-red-800 hover:text-white font-medium py-2 px-4 rounded border border-red-500"
              onClick={onClose}
            >
              না
            </button>
            <button
              className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded"
              onClick={onConfirm}
            >
              হ্যা
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default ConfirmDialog;
