import { useState } from 'react';
import { FaTrash, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  useGetCategoriesQuery, 
  useCreateCategoryMutation, 
  useDeleteCategoryMutation 
} from '../../redux/slices/categoriesApiSlice';

const CategoryListPage = () => {
  const { data: categories, isLoading, error, refetch } = useGetCategoriesQuery();
  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!name || !description) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      await createCategory({ name, description }).unwrap();
      toast.success('Category created');
      setName('');
      setDescription('');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(id).unwrap();
        toast.success('Category deleted successfully');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading categories...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Categories</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Create Category</h3>
            <form onSubmit={submitHandler}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-primary focus:border-primary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full p-2 border border-gray-300 rounded focus:ring-primary focus:border-primary"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isCreating}
                className="w-full bg-primary text-white py-2 rounded flex items-center justify-center font-semibold disabled:bg-gray-400"
              >
                <FaPlus className="mr-2" /> {isCreating ? 'Creating...' : 'Create'}
              </button>
            </form>
          </div>
        </div>

        <div className="col-span-2">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                  <th className="px-6 py-4 font-medium">ID</th>
                  <th className="px-6 py-4 font-medium">NAME</th>
                  <th className="px-6 py-4 font-medium">DESCRIPTION</th>
                  <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories?.map((category) => (
                  <tr key={category._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-500">{category._id.substring(0, 10)}...</td>
                    <td className="px-6 py-4 font-medium text-gray-800">{category.name}</td>
                    <td className="px-6 py-4 text-gray-600">{category.description.substring(0, 30)}...</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => deleteHandler(category._id)}
                        disabled={isDeleting}
                        className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-md ml-2"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {categories?.length === 0 && (
              <div className="text-center py-8 text-gray-500">No categories found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryListPage;
