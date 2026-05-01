import UserCreateForm from '@/components/forms/UserCreateForm';

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Quản lý người dùng
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Tạo người dùng mới
          </h2>
          <UserCreateForm />
        </div>
      </div>
    </div>
  );
}