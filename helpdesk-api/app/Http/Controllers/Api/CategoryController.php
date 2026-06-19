<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;

class CategoryController extends Controller
{

    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Category::latest()->get()
        ]);
    }

    public function store(Request $request)
    {

        $request->validate([
            'name' => 'required|max:255'
        ]);

        $category = Category::create([
            'name' => $request->name,
            'status' => true
        ]);

        return response()->json($category);
    }


    public function show(Category $category)
    {

        return response()->json($category);
    }

    public function update(Request $request, Category $category)
    {
        $request->validate([
            'name' => 'required|max:255'
        ]);

        $category->update([
            'name' => $request->name,
            'status' => $request->status
        ]);

        return response()->json($category);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->json([
            'message' => 'Category Deleted'
        ]);
    }
}
