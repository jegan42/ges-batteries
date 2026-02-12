<?php

namespace App\Http\Controllers;

use App\Models\Battery;
use Illuminate\Http\Request;
use App\Http\Requests\StoreMeasurementRequest;

class BatteryController extends Controller
{
    public function index()
    {
        return response()->json(Battery::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'serial_number' => 'required|unique:batteries',
            'capacity' => 'required|integer',
            'location' => 'required|string',
        ]);

        $battery = Battery::create($validated);

        return response()->json($battery, 201);
    }

    public function show($id)
    {
        $battery = Battery::find($id);
        if (!$battery) {
            return response()->json(['message' => 'Not Found'], 404);
        }
        return response()->json($battery);
    }

    public function update(Request $request, $id)
    {
        $battery = Battery::find($id);
        if (!$battery) {
            return response()->json(['message' => 'Not Found'], 404);
        }

        $validated = $request->validate([
            'serial_number' => 'sometimes|unique:batteries,serial_number,' . $id,
            'capacity' => 'sometimes|integer',
            'location' => 'sometimes|string',
        ]);

        $battery->update($validated);

        return response()->json($battery);
    }

    public function destroy($id)
    {
        $battery = Battery::find($id);
        if (!$battery) {
            return response()->json(['message' => 'Not Found'], 404);
        }

        $battery->delete();

        return response()->json(['message' => 'Deleted successfully']);
    }

    public function addMeasurement(Request $request, $id)
    {
        $battery = Battery::findOrFail($id);

        if (!$battery) {
            return response()->json(['message' => 'Battery not found'], 404);
        }

        $validated = $request->validate([
            'charge_level' => 'required|integer|min:0|max:100',
            'temperature' => 'required|integer|min:-50|max:100',
            'measured_at' => 'nullable|date',
        ]);

        $measurement = $battery->measurements()->create([
            'charge_level' => $validated['charge_level'],
            'temperature' => $validated['temperature'],
            'measured_at' => $validated['measured_at'] ?? now(),
        ]);

        return response()->json($measurement, 201);
    }

    public function getMeasurements($id)
    {
        $battery = Battery::find($id);

        if (!$battery) {
            return response()->json(['message' => 'Battery not found'], 404);
        }

        $measurements = $battery->measurements()
            ->orderBy('measured_at', 'desc')
            ->paginate(50);


        return response()->json($measurements);
    }

    public function analytics($id)
    {
        $battery = Battery::findOrFail($id);

        $stats = $battery->measurements()
            ->selectRaw('
                AVG(charge_level) as avg_charge,
                MIN(charge_level) as min_charge,
                MAX(charge_level) as max_charge,
                AVG(temperature) as avg_temp,
                MIN(temperature) as min_temp,
                MAX(temperature) as max_temp
            ')
            ->first();


        if (!$stats || $stats->avg_charge === null) {
            return response()->json([
                'indicators' => null,
                'state_of_health' => null,
            ]);
        }

        $soh = max(0, min(100, $stats->avg_charge - ($stats->avg_temp * 0.2)));

        return response()->json([
            'indicators' => [
                'charge' => [
                    'avg' => round($stats->avg_charge, 2),
                    'min' => $stats->min_charge,
                    'max' => $stats->max_charge,
                ],
                'temperature' => [
                    'avg' => round($stats->avg_temp, 2),
                    'min' => $stats->min_temp,
                    'max' => $stats->max_temp,
                ],
            ],
            'state_of_health' => round($soh, 2),
        ]);
    }
}
