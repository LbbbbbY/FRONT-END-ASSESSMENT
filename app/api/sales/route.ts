/**
 * Sales API Route
 * 
 * This API route provides dynamic sales data for the dashboard application.
 * It generates realistic sales data for 2022-2024 years with random values
 * within realistic ranges to simulate real-world sales patterns.
 * 
 * Features:
 * - Dynamic data generation (not static files)
 * - Realistic sales ranges per year
 * - API delay simulation for realistic behavior
 * - Proper error handling and HTTP status codes
 * - Cache control headers for fresh data
 * 
 * @route GET /api/sales
 * @returns JSON array of sales data with year and total_sales fields
 */

import { NextResponse } from "next/server";

/**
 * Sales data structure representing individual sales records
 * @interface SalesData
 */
type SalesData = {
  year: number;
  total_sales: number;
};

/**
 * Generates random sales data for 2022-2024 years
 * 
 * Uses realistic sales ranges based on typical business patterns:
 * - 2022: $2M - $5M (recovery year)
 * - 2023: $3M - $6M (growth year) 
 * - 2024: $1.5M - $4M (market adjustment)
 * 
 * @returns Array of sales data objects with random values within realistic ranges
 */
function generateRandomSalesData(): SalesData[] {
  // Define realistic sales ranges for each year based on business patterns
  const salesRanges = {
    2022: { min: 2000000, max: 5000000 }, // Recovery year with moderate growth
    2023: { min: 3000000, max: 6000000 }, // Peak growth year
    2024: { min: 1500000, max: 4000000 }  // Market adjustment year
  };

  // Generate random sales data for each year
  return Object.entries(salesRanges).map(([year, range]) => ({
    year: parseInt(year),
    total_sales: Math.floor(Math.random() * (range.max - range.min + 1)) + range.min
  }));
}

/**
 * Simulates realistic API delay for better user experience
 * 
 * Real APIs often have network latency, so this simulates that behavior
 * to make the application feel more realistic during development.
 * 
 * @returns Promise that resolves after a random delay (100-300ms)
 */
function simulateApiDelay(): Promise<void> {
  // Random delay between 100-300ms to simulate network latency
  const delay = 100 + Math.random() * 200;
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * GET handler for the sales API endpoint
 * 
 * Generates and returns dynamic sales data with proper error handling.
 * Implements realistic API behavior with delays and proper HTTP responses.
 * 
 * @returns NextResponse with sales data or error information
 */
export async function GET() {
  try {
    // Simulate realistic API call delay
    await simulateApiDelay();
    
    // Generate fresh sales data
    const salesData = generateRandomSalesData();
    
    // Return successful response with proper headers
    return NextResponse.json(salesData, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        // Prevent caching to ensure fresh data on each request
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
  } catch (error) {
    // Log error for debugging
    console.error("Failed to generate sales data:", error);
    
    // Return user-friendly error response
    return NextResponse.json(
      { 
        error: "Failed to fetch sales data from API",
        message: "Unable to generate sales data at this time"
      }, 
      { status: 500 }
    );
  }
}
