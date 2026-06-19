<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;

class DashboardController extends Controller
{



    public function stats()
    {
        $userId = request()->get('user_id');
        $role = request()->get('role');

        // USER DASHBOARD
        if ($role === 'user') {

            return response()->json([

                'totalTickets' => Ticket::where(
                    'user_id',
                    $userId
                )->count(),

                'openTickets' => Ticket::where(
                    'user_id',
                    $userId
                )
                    ->where('status', 'open')
                    ->count(),

                'inProgressTickets' => Ticket::where(
                    'user_id',
                    $userId
                )
                    ->where('status', 'in_progress')
                    ->count(),

                'closedTickets' => Ticket::where(
                    'user_id',
                    $userId
                )
                    ->where('status', 'closed')
                    ->count(),

                'recentTickets' => Ticket::where(
                    'user_id',
                    $userId
                )
                    ->latest()
                    ->take(5)
                    ->get(),

                'recentTickets' => Ticket::where(
                    'user_id',
                    $userId
                )
                    ->latest()
                    ->take(5)
                    ->get(),

            ]);
        }

        // ADMIN DASHBOARD
        return response()->json([

            'totalTickets' => Ticket::count(),

            'openTickets' => Ticket::where(
                'status',
                'open'
            )->count(),

            'inProgressTickets' => Ticket::where(
                'status',
                'in_progress'
            )->count(),

            'resolvedTickets' => Ticket::where(
                'status',
                'resolved'
            )->count(),

            'closedTickets' => Ticket::where(
                'status',
                'closed'
            )->count(),

            'recentTickets' => Ticket::latest()
                ->take(5)
                ->get(),

        ]);
    }
}
