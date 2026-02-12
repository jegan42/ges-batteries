<?php

namespace App\Models;

use App\Models\Measurement;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Battery extends Model
{
    use HasFactory;

    protected $fillable = [
        'serial_number',
        'capacity',
        'location',
    ];

    public function measurements()
    {
        return $this->hasMany(Measurement::class);
    }
}
