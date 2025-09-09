import React from 'react';
import type { SearchCriteria } from '../types';
import SearchBar from '../components/search/SearchBar';

interface HomePageProps {
    onSearch: (criteria: SearchCriteria) => void;
}

const destinations = [
    { name: 'Paris, France', image: '/image/dest-paris.jpg' },
    { name: 'Kyoto, Japan', image: '/image/dest-kyoto.jpg' },
    { name: 'Santorini, Greece', image: '/image/dest-santorini.jpg' },
    { name: 'Rome, Italy', image: '/image/dest-rome.jpg' },
    { name: 'Bora Bora', image: '/image/dest-borabora.jpg' },
];

const HomePage: React.FC<HomePageProps> = ({ onSearch }) => {
    return (
        <div>
            <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: "url('/image/hero-main.jpg')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white text-center p-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Stay</h1>
                    <p className="text-base sm:text-lg md:text-xl max-w-2xl">Search and book from our exclusive collection of hotels.</p>
                </div>
            </div>

            <div className="relative px-4 -mt-24 z-10">
                <div className="max-w-5xl mx-auto">
                    <SearchBar onSearch={onSearch} />
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-3xl font-bold mb-8 text-gray-800">Trending Destinations</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {destinations.map((dest) => (
                        <div key={dest.name} className="relative rounded-lg overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300">
                            <img src={dest.image} alt={dest.name} className="w-full h-72 object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-4">
                                <h3 className="text-white text-xl font-bold">{dest.name.split(',')[0]}</h3>
                                {dest.name.split(',')[1] && <p className="text-white text-sm">{dest.name.split(',')[1]}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
