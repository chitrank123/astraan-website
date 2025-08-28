import React, { useState } from 'react';
import { ViewerModal } from '../components/ViewerModal';
import { Icons } from '../assets/icons';

// Mock data using reliable, public image URLs
const tees = [
  { id: 1, name: 'The Void Tee', price: '$50.00', color: '#000000', designUrl: 'https://i.imgur.com/CMeQWd3.png' },
  { id: 2, name: 'The Lime Tee', price: '$50.00', color: '#d4d4d8', designUrl: 'https://i.imgur.com/a02G0Qy.png' },
  { id: 3, name: 'The Glitch Tee', price: '$55.00', color: '#ffffff', designUrl: 'https://i.imgur.com/2v3gS3h.png' },
  { id: 4, name: 'The Astro Tee', price: '$55.00', color: '#18181b', designUrl: 'https://i.imgur.com/sUTb24f.png' },
];

export const TeesCollectionPage = ({ navigate }) => {
  const [selectedTee, setSelectedTee] = useState(null);

  const TeeCard = ({ tee }) => (
    <button onClick={() => setSelectedTee(tee)} className="group text-center w-full">
      <div className="bg-gray-900 rounded-lg aspect-square flex items-center justify-center p-8 transition-all duration-300 group-hover:bg-gray-800">
        <img src={tee.designUrl} alt={tee.name} className="max-h-full w-auto transition-transform duration-300 group-hover:scale-110" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{tee.name}</h3>
      <p className="text-gray-400">{tee.price}</p>
    </button>
  );

  return (
    <>
      <div id="tees-collection" className="min-h-screen bg-[#050505] py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
              <div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">The Tee Collection</h2>
                  <p className="text-gray-500 mt-2">Click a design to enter the viewer.</p>
              </div>
              <button onClick={() => navigate('home')} className="text-gray-400 hover:text-white transition-colors">
                  <Icons.Close />
              </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {tees.map(tee => <TeeCard key={tee.id} tee={tee} />)}
          </div>
        </div>
      </div>
      <ViewerModal tee={selectedTee} onClose={() => setSelectedTee(null)} />
    </>
  );
};
