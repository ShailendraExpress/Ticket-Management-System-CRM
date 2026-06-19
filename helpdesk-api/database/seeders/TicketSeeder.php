<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Ticket;

class TicketSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        
        Ticket::insert([

            [
                'ticket_no' => 'HD-1001',
                'user_id' => 1,
                'category_id' => 1,
                'subject' => 'Unable to Login',
                'description' => 'User cannot login to portal.',
                'priority' => 'high',
                'status' => 'open',
                'assigned_to' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],

            [
                'ticket_no' => 'HD-1002',
                'user_id' => 1,
                'category_id' => 2,
                'subject' => 'Email Not Working',
                'description' => 'Unable to send emails.',
                'priority' => 'medium',
                'status' => 'in_progress',
                'assigned_to' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],

            [
                'ticket_no' => 'HD-1003',
                'user_id' => 1,
                'category_id' => 3,
                'subject' => 'Printer Issue',
                'description' => 'Printer is offline.',
                'priority' => 'low',
                'status' => 'closed',
                'assigned_to' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],

        ]);

    }
}
