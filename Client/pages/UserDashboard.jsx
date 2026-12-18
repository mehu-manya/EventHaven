import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';
import { FaTicketAlt, FaTimesCircle } from 'react-icons/fa';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [cancellingId, setCancellingId] = useState(null);
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchBookings();
    }, [user, navigate]);

    const fetchBookings = async () => {
        setRefreshing(true);
        try {
            const { data } = await api.get('/bookings/my');
            setBookings(data);
        } catch (error) {
            console.error('Error fetching bookings', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const visibleBookings = bookings.filter((booking) => {
        const matchesFilter = filter === 'all' || booking.status === filter;
        return matchesFilter && (booking.eventId?.title || '').toLowerCase().includes(search.trim().toLowerCase());
    });

    const cancelBooking = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking request?')) {
            setCancellingId(id);
            try {
                await api.delete(`/bookings/${id}`);
                await fetchBookings();
            } catch (error) {
                alert(error.response?.data?.error || error.response?.data?.message || 'Error cancelling booking');
            } finally {
                setCancellingId(null);
            }
        }
    };

    if (loading) return <div className="text-center py-20 text-xl font-semibold">Loading dashboard...</div>;

    return (
        <div className="max-w-6xl mx-auto pb-12">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 sm:p-8 mb-8 text-white shadow-xl shadow-indigo-200/60">
                <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10" />
                <div className="relative flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-6">
                <div className="w-20 h-20 bg-white/15 ring-1 ring-white/30 text-white rounded-2xl flex items-center justify-center text-3xl font-bold uppercase tracking-widest shrink-0 shadow-inner">
                    {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="flex flex-col items-center sm:items-start">
                    <p className="mb-1 text-sm font-semibold uppercase tracking-[.18em] text-indigo-100">Your EventHaven account</p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">Welcome, {user?.name}!</h1>
                    <p className="text-indigo-100 flex items-center justify-center sm:justify-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(110,231,183,.18)]"></span> User Dashboard
                    </p>
                </div>
                </div>
                <div className="relative mt-6 flex flex-wrap justify-center gap-3 sm:justify-start sm:pl-[6.5rem]">
                    <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">{bookings.length} booking{bookings.length === 1 ? '' : 's'}</span>
                    <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">{bookings.filter(b => b.status === 'confirmed').length} confirmed</span>
                </div>
            </div>

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                    <FaTicketAlt className="text-gray-700" /> My Bookings requests
                </h2>
                <button onClick={fetchBookings} disabled={refreshing} className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-wait disabled:opacity-50">
                    {refreshing ? 'Refreshing…' : '↻ Refresh'}
                </button>
            </div>

            {bookings.length > 0 && <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Find an event booking…" className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
                <div className="flex rounded-xl bg-gray-100 p-1">
                    {['all', 'pending', 'confirmed'].map(status => <button key={status} onClick={() => setFilter(status)} className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${filter === status ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}>{status}</button>)}
                </div>
            </div>}

            {bookings.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaTicketAlt className="text-gray-300 text-3xl" />
                    </div>
                    <p className="text-xl text-gray-500 mb-6 mt-4 font-medium">You haven't booked any events yet.</p>
                    <Link to="/" className="inline-block bg-gray-900 hover:bg-black text-white font-bold py-3 px-8 rounded-lg transition shadow-md">
                        Browse Events
                    </Link>
                </div>
            ) : (
                visibleBookings.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
                        <p className="font-semibold text-gray-700">No matching bookings</p>
                        <p className="mt-1 text-sm text-gray-500">Try another status filter or search term.</p>
                    </div>
                ) : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleBookings.map((booking) => (
                        <div key={booking._id} className="group bg-white rounded-2xl overflow-hidden shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl border border-gray-100 hover:border-indigo-100 flex flex-col">
                            <div className="p-6 border-b border-gray-50 flex-grow">
                                {booking.eventId ? (
                                    <>
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-lg font-bold text-gray-900 leading-tight">{booking.eventId.title}</h3>
                                            <div className="flex flex-col gap-1 items-end">
                                                <span className={`px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                                {booking.status !== 'cancelled' && (
                                                    <span className={`px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider ${booking.paymentStatus === 'paid' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                                                        }`}>
                                                        {booking.paymentStatus.replace('_', ' ')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-500 mb-4 space-y-1">
                                            <p><strong className="text-gray-700">Date:</strong> {new Date(booking.eventId.date).toLocaleDateString()}</p>
                                            <p><strong className="text-gray-700">Amount:</strong> {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}</p>
                                            <p><strong className="text-gray-700">Requested:</strong> {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'Date unavailable'}</p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-red-500 italic">Event details unavailable (might have been deleted)</p>
                                )}
                            </div>
                                    <div className="p-4 bg-gray-50 group-hover:bg-indigo-50/50 transition flex justify-between items-center shrink-0">
                                {booking.eventId && booking.status !== 'cancelled' ? (
                                    <>
                                        <Link to={`/events/${booking.eventId._id}`} className="rounded-lg px-3 py-2 text-indigo-700 font-bold text-sm transition hover:bg-indigo-100">View Event →</Link>
                                        <button
                                            onClick={() => cancelBooking(booking._id)}
                                            disabled={cancellingId === booking._id}
                                            className="rounded-lg px-3 py-2 text-red-600 font-semibold text-sm hover:bg-red-100 transition flex items-center gap-1 disabled:cursor-wait disabled:opacity-50"
                                        >
                                            <FaTimesCircle /> {cancellingId === booking._id ? 'Cancelling…' : 'Cancel'}
                                        </button>
                                    </>
                                ) : (
                                    <div className="w-full text-center text-sm text-gray-500 italic">Booking Cancelled</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
