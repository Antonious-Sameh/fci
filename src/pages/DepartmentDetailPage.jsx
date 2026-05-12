import React from 'react';
import { useParams } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';

const DepartmentDetailPage = () => {
  const { departmentId } = useParams();

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold uppercase mb-4">Department: {departmentId}</h1>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg italic">Faculty members and research areas for {departmentId}.</div>
          <div className="p-4 border rounded-lg italic">Department requirements and curriculum.</div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DepartmentDetailPage;