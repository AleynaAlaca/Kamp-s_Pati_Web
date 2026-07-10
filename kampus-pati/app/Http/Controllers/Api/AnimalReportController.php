<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AnimalReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AnimalReportController extends Controller
{
    public function index()
    {
        return AnimalReport::query()
            ->latest()
            ->get()
            ->map(fn (AnimalReport $report) => $this->formatReport($report));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'animal_type' => 'required|string|max:100',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'location_name' => 'required|string|max:255',
            'health_status' => 'nullable|string|max:100',
            'latitude' => 'required|numeric|between:-90,90',
            'longitude' => 'required|numeric|between:-180,180',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'status' => 'nullable|string|in:lost,seen,found',
        ]);

        $validated['status'] = $validated['status'] ?? 'lost';
        $validated['user_id'] = $request->user()?->id;

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('animal_reports', 'public');
        }

        unset($validated['image']);

        $report = AnimalReport::create($validated);

        return response()->json($this->formatReport($report), 201);
    }

    public function show(string $id)
    {
        $report = AnimalReport::find($id);

        if (! $report) {
            return response()->json(['message' => 'İhbar bulunamadı.'], 404);
        }

        return response()->json($this->formatReport($report));
    }

    public function update(Request $request, string $id)
    {
        $report = AnimalReport::find($id);

        if (! $report) {
            return response()->json(['message' => 'İhbar bulunamadı.'], 404);
        }

        $validated = $request->validate([
            'animal_type' => 'sometimes|required|string|max:100',
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'location_name' => 'sometimes|required|string|max:255',
            'health_status' => 'nullable|string|max:100',
            'latitude' => 'sometimes|required|numeric|between:-90,90',
            'longitude' => 'sometimes|required|numeric|between:-180,180',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'status' => 'nullable|string|in:lost,seen,found',
        ]);

        if ($request->hasFile('image')) {
            if ($report->image_path) {
                Storage::disk('public')->delete($report->image_path);
            }

            $validated['image_path'] = $request->file('image')->store('animal_reports', 'public');
        }

        unset($validated['image']);

        $report->update($validated);

        return response()->json($this->formatReport($report->fresh()));
    }

    public function destroy(string $id)
    {
        $report = AnimalReport::find($id);

        if (! $report) {
            return response()->json(['message' => 'İhbar bulunamadı.'], 404);
        }

        if ($report->image_path) {
            Storage::disk('public')->delete($report->image_path);
        }

        $report->delete();

        return response()->json(['message' => 'İhbar silindi.']);
    }

    private function formatReport(AnimalReport $report): array
    {
        $data = $report->toArray();
        $data['image_url'] = $report->image_path
            ? url(Storage::disk('public')->url($report->image_path))
            : null;

        return $data;
    }
}
