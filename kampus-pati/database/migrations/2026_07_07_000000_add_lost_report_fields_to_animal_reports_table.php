<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('animal_reports', 'location_name')) {
            Schema::table('animal_reports', function (Blueprint $table) {
                $table->string('location_name')->nullable()->after('description');
            });
        }

        DB::table('animal_reports')->where('status', 'open')->update(['status' => 'lost']);
        DB::table('animal_reports')->where('status', 'in_progress')->update(['status' => 'seen']);
        DB::table('animal_reports')->where('status', 'resolved')->update(['status' => 'found']);

        Schema::table('animal_reports', function (Blueprint $table) {
            $table->string('status')->default('lost')->change();
        });
    }

    public function down(): void
    {
        DB::table('animal_reports')->where('status', 'lost')->update(['status' => 'open']);
        DB::table('animal_reports')->where('status', 'seen')->update(['status' => 'in_progress']);
        DB::table('animal_reports')->where('status', 'found')->update(['status' => 'resolved']);

        Schema::table('animal_reports', function (Blueprint $table) {
            $table->string('status')->default('open')->change();
        });

        if (Schema::hasColumn('animal_reports', 'location_name')) {
            Schema::table('animal_reports', function (Blueprint $table) {
                $table->dropColumn('location_name');
            });
        }
    }
};
