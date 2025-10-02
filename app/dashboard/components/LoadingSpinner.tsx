/**
 * LoadingSpinner Component
 * 
 * A reusable loading spinner component that displays when data is being fetched.
 * Follows atomic design principles - single responsibility for loading state display.
 * 
 * @returns JSX element with loading animation and user-friendly message
 */
export const LoadingSpinner = () => (
  <div className="h-96 flex items-center justify-center">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
      <p className="text-gray-600 text-lg">Loading sales data...</p>
      <p className="text-gray-400 text-sm mt-2">Please wait while we fetch the latest information</p>
    </div>
  </div>
);
