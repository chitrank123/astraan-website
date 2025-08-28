import React from 'react';
import { Tshirt3DViewer } from './Tshirt3DViewer';
import { Icons } from '../assets/icons';

export const ViewerModal = ({ tee, onClose }) => {
  if (!tee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center">
      <div className="relative w-full h-full max-w-lg max-h-[80vh] bg-[#111111] rounded-lg shadow-2xl flex flex-col">
        <button onClick={onClose} className="absolute top-3 right-3 z-10 text-gray-400 hover:text-white">
          <Icons.Close />
        </button>
        <div className="flex-grow w-full h-full">
          <Tshirt3DViewer designUrl={tee.designUrl} color={tee.color} />
        </div>
        <div className="p-4 border-t border-gray-800 text-center">
            <h3 className="text-xl font-bold">{tee.name}</h3>
            <p className="text-lime-300 text-lg">{tee.price}</p>
        </div>
      </div>
    </div>
  );
};
