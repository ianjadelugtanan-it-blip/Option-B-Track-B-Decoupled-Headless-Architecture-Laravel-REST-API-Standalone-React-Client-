import { useEffect, useState } from 'react';

const API_URL = 'http://127.0.0.1:8000/api/events';

const emptyForm = {
  title: '',
  venue: '',
  event_date: '',
  description: '',
};

export default function App() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load events:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.status === 422) {
        setErrors(data.errors || {});
        return;
      }

      if (!res.ok) {
        throw new Error(data.message || 'Request failed');
      }

      if (editingId) {
        setEvents((prev) => prev.map((ev) => (ev.id === editingId ? data : ev)));
        setEditingId(null);
      } else {
        setEvents((prev) => [data, ...prev]);
      }

      setForm(emptyForm);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(event) {
    setErrors({});
    setEditingId(event.id);
    setForm({
      title: event.title,
      venue: event.venue,
      event_date: event.event_date,
      description: event.description,
    });
  }

  function cancelEdit() {
    setErrors({});
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(id) {
    if (!confirm('Delete this event?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setEvents((prev) => prev.filter((ev) => ev.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete event:', err);
    }
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Campus Event Manager</h1>
        <p style={{ color: '#555', marginTop: 4 }}>
          Track B: Decoupled Laravel REST API + Standalone React Client
        </p>
      </header>

      <section style={{ background: '#fff', border: '1px solid #ddd', borderRadius: 8, padding: 20, marginBottom: 24 }}>
        <h2 style={{ marginTop: 0 }}>{editingId ? 'Edit Event' : 'Add New Event'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Tech Symposium"
              style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            />
            {errors.title && <p style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>{errors.title[0]}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Venue</label>
            <input
              type="text"
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              placeholder="e.g. Main Auditorium"
              style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            />
            {errors.venue && <p style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>{errors.venue[0]}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Event Date</label>
            <input
              type="date"
              value={form.event_date}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
              style={{ padding: 8 }}
            />
            {errors.event_date && <p style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>{errors.event_date[0]}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Event details..."
              style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            />
            {errors.description && <p style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>{errors.description[0]}</p>}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" disabled={submitting} style={{ padding: '8px 16px', cursor: 'pointer' }}>
              {editingId ? 'Update Event' : 'Create Event'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <h2>Upcoming Events ({events.length})</h2>
        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p style={{ color: '#666' }}>No events yet. Create your first campus event above.</p>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {events.map((event) => (
              <div
                key={event.id}
                style={{
                  background: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: 8,
                  padding: 16,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 16,
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 4px' }}>{event.title}</h3>
                  <p style={{ margin: '0 0 4px', fontSize: 14, color: '#444' }}>
                    <strong>Venue:</strong> {event.venue} | <strong>Date:</strong> {event.event_date}
                  </p>
                  <p style={{ margin: 0, fontSize: 14, color: '#555' }}>{event.description}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button type="button" onClick={() => startEdit(event)} style={{ padding: '6px 12px', cursor: 'pointer' }}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(event.id)}
                    style={{ padding: '6px 12px', cursor: 'pointer', color: '#dc2626' }}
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
  );
}
