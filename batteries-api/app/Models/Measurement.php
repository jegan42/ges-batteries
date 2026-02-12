<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class Measurement extends Model
{
    use HasFactory;

    protected $fillable = [
        'battery_id',
        'measured_at',
        'charge_level',
        'temperature',
    ];

    protected $casts = [
        'measured_at' => 'datetime',
    ];

    public function battery()
    {
        return $this->belongsTo(Battery::class);
    }
}
