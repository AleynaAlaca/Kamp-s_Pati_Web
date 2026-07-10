<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('animal_reports', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable()->change();
            $table->text('description')->nullable()->change();
            $table->string('health_status')->nullable()->change();
            $table->string('image_path')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('animal_reports', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
            $table->string('health_status')->nullable(false)->change();
            $table->string('image_path')->nullable(false)->change();
        });
    }
};