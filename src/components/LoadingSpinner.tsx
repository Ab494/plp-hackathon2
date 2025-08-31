import React from 'react';
import { BookOpen } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="text-center">
        <div className="relative">
          <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <div className="absolute inset-0 animate-spin">
            <div className="h-12 w-12 border-2 border-blue-200 border-t-blue-600 rounded-full"></div>
          </div>
        </div>
        <p className="text-gray-600">Loading StudyMate...</p>
      </div>
    </div>
  );
}