<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnimalReport extends Model
{
    protected $fillable = [
        'user_id',
        'animal_type',
        'title',
        'description',
        'location_name',
        'health_status',
        'latitude',
        'longitude',
        'image_path',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'float',
            'longitude' => 'float',
        ];
    }
}
