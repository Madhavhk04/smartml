import React from 'react';

const DatasetCard = ({ title, description, icon, onClick, active }) => {
    return (
        <div
            className={`glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 text-center cursor-pointer transition-all duration-300 transform hover:scale-105 border
        ${active ? 'border-blue-400 bg-white/20 ring-2 ring-blue-400/50' : 'border-white/10 hover:border-white/30'}
      `}
            onClick={onClick}
        >
            <div className="text-5xl mb-2 drop-shadow-lg">{icon}</div>
            <h3 className="text-xl font-bold tracking-wide">{title}</h3>
            <p className="text-gray-300 text-sm">{description}</p>
        </div>
    );
};

export default DatasetCard;
