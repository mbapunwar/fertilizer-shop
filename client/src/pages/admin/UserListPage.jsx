import { FaTrash, FaCheck, FaTimes, FaEdit } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useGetUsersQuery, useDeleteUserMutation } from '../../redux/slices/usersApiSlice';

const UserListPage = () => {
  const { data: users, isLoading, error, refetch } = useGetUsersQuery();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id).unwrap();
        toast.success('User deleted successfully');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading users...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Users</h2>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">NAME</th>
                <th className="px-6 py-4 font-medium">EMAIL</th>
                <th className="px-6 py-4 font-medium">ADMIN</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users?.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">{user._id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                  <td className="px-6 py-4"><a href={`mailto:${user.email}`} className="text-blue-500 hover:underline">{user.email}</a></td>
                  <td className="px-6 py-4">
                    {user.role === 'admin' ? (
                      <FaCheck className="text-green-500" />
                    ) : (
                      <FaTimes className="text-red-500" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-3">
                      <Link to={`/admin/user/${user._id}/edit`}>
                        <button
                          className="text-blue-500 hover:text-blue-700 p-2 bg-blue-50 rounded-md"
                          title="Edit user"
                        >
                          <FaEdit />
                        </button>
                      </Link>
                      <button
                        onClick={() => deleteHandler(user._id)}
                        disabled={isDeleting || user.role === 'admin'}
                        className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                        title={user.role === 'admin' ? "Cannot delete admin user" : "Delete user"}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users?.length === 0 && (
            <div className="text-center py-8 text-gray-500">No users found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserListPage;
