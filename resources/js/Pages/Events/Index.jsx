import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ events }) {
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        title: '',
        venue: '',
        event_date: '',
        description: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(`/events/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/events', {
                onSuccess: () => reset(),
            });
        }
    };

    const startEdit = (event) => {
        clearErrors();
        setEditingId(event.id);
        setData({
            title: event.title,
            venue: event.venue,
            event_date: event.event_date,
            description: event.description,
        });
    };

    const cancelEdit = () => {
        clearErrors();
        setEditingId(null);
        reset();
    };

    const handleDelete = (id) => {
        if (confirm('Delete this event?')) {
            router.delete(`/events/${id}`);
        }
    };

    return (
        <>
            <Head title="Campus Event Manager" />
            <div className="min-h-screen bg-slate-50 py-10 px-4">
                <div className="max-w-4xl mx-auto space-y-8">
                    <header className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">
                                Campus Event Manager
                            </h1>
                            <p className="text-sm text-slate-600 mt-1">
                                Track A: Laravel + Inertia.js + React CRUD
                            </p>
                        </div>
                    </header>

                    {/* Form */}
                    <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h2 className="text-lg font-semibold text-slate-800 mb-4">
                            {editingId ? 'Edit Event' : 'Add New Event'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="e.g. Tech Symposium"
                                    />
                                    {errors.title && (
                                        <p className="text-xs text-red-600 mt-1">{errors.title}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Venue
                                    </label>
                                    <input
                                        type="text"
                                        value={data.venue}
                                        onChange={(e) => setData('venue', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="e.g. Main Auditorium"
                                    />
                                    {errors.venue && (
                                        <p className="text-xs text-red-600 mt-1">{errors.venue}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Event Date
                                </label>
                                <input
                                    type="date"
                                    value={data.event_date}
                                    onChange={(e) => setData('event_date', e.target.value)}
                                    className="w-full md:w-64 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {errors.event_date && (
                                    <p className="text-xs text-red-600 mt-1">{errors.event_date}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    rows={3}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="Event details..."
                                />
                                {errors.description && (
                                    <p className="text-xs text-red-600 mt-1">{errors.description}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    {editingId ? 'Update Event' : 'Create Event'}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={cancelEdit}
                                        className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>

                    {/* Events List */}
                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-800">
                            Upcoming Events ({events.length})
                        </h2>
                        {events.length === 0 ? (
                            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
                                No events yet. Create your first campus event above.
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {events.map((event) => (
                                    <div
                                        key={event.id}
                                        className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <h3 className="text-base font-semibold text-slate-900">
                                                    {event.title}
                                                </h3>
                                                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                                                    {event.event_date}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-600 font-medium">
                                                Venue: {event.venue}
                                            </p>
                                            <p className="text-sm text-slate-600">
                                                {event.description}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => startEdit(event)}
                                                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(event.id)}
                                                className="px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </>
    );
}
