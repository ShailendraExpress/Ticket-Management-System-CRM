<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
             $table->string('ticket_no')->unique();

        $table->foreignId('user_id')
              ->constrained()
              ->cascadeOnDelete();

        $table->foreignId('category_id')
              ->constrained()
              ->cascadeOnDelete();

        $table->string('subject');

        $table->longText('description');

        $table->enum('priority', [
            'low',
            'medium',
            'high',
            'critical'
        ])->default('medium');

        $table->enum('status', [
            'open',
            'in_progress',
            'resolved',
            'closed'
        ])->default('open');

        $table->foreignId('assigned_to')
              ->nullable()
              ->constrained('users')
              ->nullOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
