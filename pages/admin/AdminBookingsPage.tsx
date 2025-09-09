import React, { useState, useMemo, useRef, useEffect } from 'react';
import type { BookingActivity, Activity, BookingDetails } from '../../types';
import { ROOM_DETAILS } from '../../constants';
import { PencilIcon, TrashIcon, BriefcaseIcon, CheckCircleIcon, XCircleIcon, ChevronDownIcon } from '../../components/icons';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import EditBookingModal from '../../components/admin/EditBookingModal';

interface AdminBookingsPageProps {
    bookings: BookingActivity[];
    onUpdateBooking: (activityId: string, updates: Partial<Omit<Activity, 'id'>>) => void;
    onDeleteBooking: (activityId: string) => void;
}

const StatusBadge: React.FC<{ status: BookingDetails['status'] }> = ({ status }) => {
    const baseClasses = "px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize";
    switch (status) {
        case 'confirmed':
            return <span className={`${baseClasses} bg-green-100 text-green-800`}>Confirmed</span>;
        case 'pending':
            return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Pending</span>;
        case 'cancelled':
            return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Cancelled</span>;
        case 'declined':
             return <span className={`${baseClasses} bg-red-100 text-red-800`}>Declined</span>;
        default:
            return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Unknown</span>;
    }
};

const statusOptions: { value: string; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'declined', label: 'Declined' },
];

const AdminBookingsPage: React.FC<AdminBookingsPageProps> = ({ bookings, onUpdateBooking, onDeleteBooking }) => {
    const [bookingToEdit, setBookingToEdit] = useState<BookingActivity | null>(null);
    const [bookingToDelete, setBookingToDelete] = useState<BookingActivity | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const statusCounts = useMemo(() => {
        const counts: { [key: string]: number } = {
            all: bookings.length,
            pending: 0,
            confirmed: 0,
            cancelled: 0,
            declined: 0,
        };
        for (const booking of bookings) {
            counts[booking.details.status]++;
        }
        return counts;
    }, [bookings]);

    const filteredBookings = useMemo(() => {
        return bookings.filter(booking => {
            const room = ROOM_DETAILS.find(r => r.id === booking.details.roomId);
            const roomName = room ? room.name : '';
            const guestName = booking.details.guestName;
            const searchMatch = guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              roomName.toLowerCase().includes(searchTerm.toLowerCase());
            const statusMatch = statusFilter === 'all' || booking.details.status === statusFilter;
            return searchMatch && statusMatch;
        });
    }, [bookings, searchTerm, statusFilter]);
    
    const handleDeleteConfirm = () => {
        if (bookingToDelete) {
            onDeleteBooking(bookingToDelete.id);
            setBookingToDelete(null);
        }
    };

    const handleUpdateConfirm = (updates: Partial<Omit<Activity, 'id'>>) => {
        if (bookingToEdit) {
            onUpdateBooking(bookingToEdit.id, updates);
            setBookingToEdit(null);
        }
    };

    const handleStatusUpdate = (booking: BookingActivity, status: 'confirmed' | 'declined') => {
        onUpdateBooking(booking.id, {
            details: {
                ...booking.details,
                status: status,
            }
        });
    };

    return (
        <div>
            <div className="mb-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Manage Bookings</h1>
                 <div className="text-right">
                    <p className="text-xl font-bold text-primary">{bookings.length}</p>
                    <p className="text-sm text-gray-500">Total Bookings</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4 bg-white border-b space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <input
                            type="text"
                            placeholder="Search by guest name or room..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full md:w-1/3 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                     <div className="bg-gray-100 p-1 rounded-lg flex flex-wrap items-center gap-2">
                        {statusOptions.map(option => (
                            <button
                                key={option.value}
                                onClick={() => setStatusFilter(option.value)}
                                className={`flex-1 text-center px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                                    statusFilter === option.value
                                        ? 'bg-white text-primary shadow'
                                        : 'text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                <span>{option.label}</span>
                                <span className={`ml-2 text-xs font-bold px-2 py-0.5 rounded-full ${
                                     statusFilter === option.value
                                        ? 'bg-primary/10 text-primary'
                                        : 'bg-gray-300 text-gray-700'
                                }`}>
                                    {statusCounts[option.value]}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {filteredBookings.length > 0 ? (
                        <table className="w-full min-w-max">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBookings.map((booking) => {
                                    const room = ROOM_DETAILS.find(r => r.id === booking.details.roomId);
                                    return (
                                        <tr key={booking.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">{booking.details.guestName}</div>
                                                <div className="text-sm text-gray-500">{booking.details.email}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{room?.name || 'Unknown Room'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {booking.details.checkIn} to {booking.details.checkOut}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₱{booking.details.price.toFixed(2)}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <StatusBadge status={booking.details.status} />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-1">
                                                {booking.details.status === 'pending' && (
                                                    <>
                                                        <button onClick={() => handleStatusUpdate(booking, 'confirmed')} className="text-green-600 hover:text-green-800 p-1 rounded-md hover:bg-green-500/10 transition-colors" title="Confirm booking">
                                                            <CheckCircleIcon className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleStatusUpdate(booking, 'declined')} className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-500/10 transition-colors" title="Decline booking">
                                                            <XCircleIcon className="w-5 h-5" />
                                                        </button>
                                                    </>
                                                )}
                                                <button onClick={() => setBookingToEdit(booking)} className="text-primary hover:text-primary-dark p-1 rounded-md hover:bg-primary/10 transition-colors" title="Edit booking">
                                                    <PencilIcon className="w-5 h-5" />
                                                </button>
                                                <button onClick={() => setBookingToDelete(booking)} className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-500/10 transition-colors" title="Delete booking">
                                                    <TrashIcon className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    ) : (
                         <div className="text-center p-8">
                            <BriefcaseIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <h2 className="text-xl font-semibold text-gray-700">No Bookings Found</h2>
                            <p className="text-gray-500 mt-2">No bookings match the current search criteria.</p>
                        </div>
                    )}
                </div>
            </div>

            {bookingToDelete && (
                <ConfirmationModal
                    isOpen={!!bookingToDelete}
                    onClose={() => setBookingToDelete(null)}
                    onConfirm={handleDeleteConfirm}
                    title="Delete Booking"
                    message={`Are you sure you want to delete the booking for "${bookingToDelete.details.guestName}"? This action is permanent.`}
                />
            )}

            {bookingToEdit && (
                <EditBookingModal
                    isOpen={!!bookingToEdit}
                    onClose={() => setBookingToEdit(null)}
                    onSave={handleUpdateConfirm}
                    booking={bookingToEdit}
                />
            )}
        </div>
    );
};

export default AdminBookingsPage;