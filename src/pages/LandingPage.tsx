
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogOut, MapPin, Car, Navigation, Wallet, Star } from 'lucide-react';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [fare, setFare] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        } else {
            const userData = localStorage.getItem('user');
            if (userData) setUser(JSON.parse(userData));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleRequestRide = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            // Mock lat/lng for now
            const rideData = {
                origin: { lat: 0, lng: 0, address: origin },
                destination: { lat: 0, lng: 0, address: destination },
                fare: parseFloat(fare)
            };

            await axios.post('http://localhost:5000/api/rides/request', rideData, {
                headers: { 'x-auth-token': token }
            });
            setMessage('Ride requested successfully!');
            setOrigin('');
            setDestination('');
            setFare('');
            setTimeout(() => setMessage(''), 3000);
        } catch (err: any) {
            setMessage('Failed to request ride.');
            console.error(err);
        }
    };

    if (!user) return <div className="h-screen flex items-center justify-center text-xl">Loading...</div>;

    return (
        <div className="relative h-screen flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-white shadow-md p-4 flex justify-between items-center z-20 relative">
                <div className="flex items-center gap-2">
                    <div className="bg-black text-white p-2 rounded-lg">
                        <Navigation size={24} fill="white" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">MyTrip</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm md:text-base">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="font-bold text-gray-700">{user.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <span className="hidden md:block font-medium">{user.name}</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full uppercase tracking-wider">{user.role}</span>
                    </div>
                    <button onClick={handleLogout} className="p-2 rounded-full hover:bg-gray-100 transition-colors" title="Logout">
                        <LogOut size={20} className="text-gray-600" />
                    </button>
                </div>
            </div>

            <div className="flex flex-1 relative">
                {/* Map Area Placeholder (Background) */}
                <div className="absolute inset-0 bg-[#e5e7eb] z-0 flex items-center justify-center">
                    {/* Pattern to simulate map */}
                    <div className="w-full h-full opacity-10" style={{
                        backgroundImage: 'radial-gradient(#9ca3af 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}></div>
                    <div className="absolute text-gray-400 font-bold text-3xl flex flex-col items-center gap-2 opacity-50">
                        <MapPin size={48} />
                        <span>Map View</span>
                    </div>
                </div>

                {/* Sidebar / Ride Request Panel */}
                <div className="w-full md:w-[400px] bg-white shadow-2xl z-10 flex flex-col h-full overflow-y-auto">
                    {user.role === 'passenger' && (
                        <div className="p-6 flex flex-col h-full">
                            <h2 className="text-2xl font-bold mb-6">Get a ride</h2>
                            <form onSubmit={handleRequestRide} className="flex flex-col gap-4">
                                <div className="space-y-4 relative">
                                    {/* Connecting Line */}
                                    <div className="absolute left-[1.15rem] top-10 bottom-10 w-0.5 bg-gray-300"></div>

                                    <div className="relative">
                                        <div className="absolute left-3 top-3.5 z-10 w-3 h-3 bg-black rounded-full"></div>
                                        <input
                                            type="text"
                                            placeholder="Pickup Location"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition-all"
                                            value={origin}
                                            onChange={(e) => setOrigin(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute left-3 top-3.5 z-10 w-3 h-3 bg-black border-2 border-white box-content"></div>
                                        <input
                                            type="text"
                                            placeholder="Dropoff Location"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition-all"
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mt-2 relative">
                                    <div className="absolute left-3 top-3.5 text-gray-500">
                                        <Wallet size={20} />
                                    </div>
                                    <input
                                        type="number"
                                        placeholder="Offer Fare (₹)"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition-all"
                                        value={fare}
                                        onChange={(e) => setFare(e.target.value)}
                                        required
                                    />
                                </div>

                                <button className="w-full py-3.5 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors mt-2 flex items-center justify-center gap-2">
                                    <Car size={20} />
                                    Request Ride
                                </button>
                                {message && (
                                    <div className={`p-3 rounded-lg text-sm text-center ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {message}
                                    </div>
                                )}
                            </form>

                            <div className="mt-8">
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Recent Locations</h3>
                                <div className="space-y-2">
                                    {['Home', 'Work', 'Gym'].map((loc) => (
                                        <div key={loc} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group">
                                            <div className="bg-gray-200 p-2 rounded-full group-hover:bg-gray-300">
                                                <MapPin size={16} className="text-gray-600" />
                                            </div>
                                            <span className="font-medium text-gray-700">{loc}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    {user.role === 'driver' && (
                        <div className="p-6">
                            <h2 className="text-2xl font-bold mb-4">Driver Dashboard</h2>
                            <div className="bg-black text-white p-6 rounded-xl shadow-lg mb-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-gray-400 text-sm">Today's Earnings</p>
                                        <h3 className="text-3xl font-bold">₹0.00</h3>
                                    </div>
                                    <div className="bg-gray-800 p-2 rounded-lg">
                                        <Wallet size={24} />
                                    </div>
                                </div>
                                <div className="flex gap-4 text-sm text-gray-400">
                                    <span>0 Rides</span>
                                    <span>0.0 hrs online</span>
                                </div>
                            </div>

                            <button className="w-full py-4 bg-green-600 text-white font-bold text-lg rounded-xl hover:bg-green-700 transition-colors shadow-md">
                                GO ONLINE
                            </button>

                            <div className="mt-8">
                                <h3 className="text-lg font-semibold mb-3">Recent Feedback</h3>
                                <div className="flex items-center gap-2 text-yellow-500 mb-2">
                                    <Star size={20} fill="currentColor" />
                                    <span className="font-bold text-black">4.9</span>
                                    <span className="text-gray-400 text-sm font-normal">(New Driver)</span>
                                </div>
                                <p className="text-gray-500 text-sm">Complete more rides to see passenger feedback here.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
