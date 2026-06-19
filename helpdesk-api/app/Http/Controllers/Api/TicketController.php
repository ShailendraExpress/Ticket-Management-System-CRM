<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Ticket;

class TicketController extends Controller
{
    public function index(Request $request)
    {
        $role = $request->get('role');
        $userId = $request->get('user_id');

        $query = Ticket::with([
            'category',
            'user',
            'assignedUser'
        ]);

        // Admin => All tickets
        if ($role === 'admin') {

            // no filter

        }

        // Agent => Only assigned tickets
        elseif ($role === 'agent') {

            $query->where(
                'assigned_to',
                $userId
            );
        }

        // User => Only own tickets
        else {

            $query->where(
                'user_id',
                $userId
            );
        }

        $tickets = $query
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $tickets
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'subject' => 'required|max:255',
            'category_id' => 'required|exists:categories,id',
            'priority' => 'required',
            'description' => 'required'
        ]);

        $lastTicket = Ticket::orderBy('id', 'desc')->first();

        if ($lastTicket) {

            $lastNumber = (int) str_replace(
                'HD-',
                '',
                $lastTicket->ticket_no
            );

            $ticketNo = 'HD-' . ($lastNumber + 1);
        } else {

            $ticketNo = 'HD-1001';
        }

        $ticket = Ticket::create([

            'ticket_no' => $ticketNo,

            'user_id' => $request->user_id,

            'category_id' => $request->category_id,

            'subject' => $request->subject,

            'description' => $request->description,

            'priority' => $request->priority,

            'status' => 'open'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Ticket created successfully',
            'data' => $ticket
        ]);
    }

    public function show(string $id)
    {
        $ticket = Ticket::with([
            'category',
            'user',
            'assignedUser',
            'replies.user'
        ])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $ticket
        ]);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'subject' => 'required|max:255',
            'category_id' => 'required|exists:categories,id',
            'priority' => 'required',
            'description' => 'required'
        ]);

        $ticket = Ticket::findOrFail($id);

        $ticket->update([

            'category_id' => $request->category_id,

            'subject' => $request->subject,

            'description' => $request->description,

            'priority' => $request->priority,

            'status' => $request->status,

            'assigned_to' => $request->assigned_to,

        ]);
        return response()->json([
            'success' => true,
            'message' => 'Ticket updated successfully',
            'data' => $ticket
        ]);
    }

    public function destroy(string $id)
    {
        $ticket = Ticket::findOrFail($id);

        $ticket->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ticket deleted successfully'
        ]);
    }
}
