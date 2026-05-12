import React from 'react';
import { useParams } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';

const CourseContentPage = () => {
  const { courseId } = useParams();

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Course: {courseId}</h1>
        <div className="aspect-video bg-black rounded-xl flex items-center justify-center text-white">
          Video Player Placeholder
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CourseContentPage;