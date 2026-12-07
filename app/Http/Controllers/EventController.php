<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index()
    {
        return Inertia::render('Events/Index', [
            'events' => Event::latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'venue' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'date'],
            'description' => ['required', 'string'],
        ]);

        Event::create($validated);

        return redirect()->back();
    }

    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'venue' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'date'],
            'description' => ['required', 'string'],
        ]);

        $event->update($validated);

        return redirect()->back();
    }

    public function destroy(Event $event)
    {
        $event->delete();

        return redirect()->back();
    }
}
