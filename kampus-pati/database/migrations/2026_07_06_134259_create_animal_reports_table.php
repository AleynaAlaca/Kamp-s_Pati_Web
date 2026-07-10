<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
{
    Schema::create('animal_reports', function (Blueprint $table) {
        $table->id();

        $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();

        $table->string('animal_type');
        $table->string('title');
        $table->text('description');

        $table->string('health_status');

        $table->decimal('latitude', 10, 7);
        $table->decimal('longitude', 10, 7);

        $table->string('image_path');

        $table->string('status')->default('open');

        $table->timestamps();
    });
}
};
