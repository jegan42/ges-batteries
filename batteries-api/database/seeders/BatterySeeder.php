<?php

namespace Database\Seeders;

use App\Models\Battery;
use App\Models\Measurement;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class BatterySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $battery1 = Battery::create([
            'serial_number' => 'SN12345',
            'capacity' => 5000,
            'location' => 'Paris',
        ]);

        $battery2 = Battery::create([
            'serial_number' => 'SN67890',
            'capacity' => 6000,
            'location' => 'Lyon',
        ]);

        $this->generateMeasurements($battery1);
        $this->generateMeasurements($battery2);
    }

    private function generateMeasurements($battery)
    {
        $start = Carbon::now()->subHours(10);

        for ($i = 0; $i < 10; $i++) {
            Measurement::create([
                'battery_id' => $battery->id,
                'charge_level' => rand(60, 100),
                'temperature' => rand(20, 40),
                'measured_at' => $start->copy()->addHours($i),
            ]);
        }
    }
}
