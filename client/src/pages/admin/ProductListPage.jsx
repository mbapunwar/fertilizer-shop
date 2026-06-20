import { Link, useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useGetProductsQuery, useDeleteProductMutation, useCreateProductMutation } from '../../redux/slices/productsApiSlice';

const ProductListPage = () => {
  const navigate = useNavigate();
  const { data: products, isLoading, error, refetch } = useGetProductsQuery({});
  
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        toast.success('Product deleted successfully');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const createProductHandler = async () => {
    if (window.confirm('Are you sure you want to create a new product?')) {
      try {
        const res = await createProduct({}).unwrap();
        toast.success('Product created successfully');
        navigate(`/admin/product/${res._id}/edit`);
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading products...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Products</h2>
        <button 
          onClick={createProductHandler}
          disabled={isCreating}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
        >
          <FaPlus />
          <span>Create Product</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">NAME</th>
                <th className="px-6 py-4 font-medium">PRICE</th>
                <th className="px-6 py-4 font-medium">CATEGORY</th>
                <th className="px-6 py-4 font-medium">BRAND</th>
                <th className="px-6 py-4 font-medium">STOCK</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products?.products?.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">{product._id.substring(0, 8)}...</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{product.productName}</td>
                  <td className="px-6 py-4">₹{product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">{product.category?.name || product.category || 'N/A'}</td>
                  <td className="px-6 py-4">{product.brand}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-3">
                      <Link 
                        to={`/admin/product/${product._id}/edit`}
                        className="text-blue-500 hover:text-blue-700 p-2 bg-blue-50 rounded-md"
                      >
                        <FaEdit />
                      </Link>
                      <button
                        onClick={() => deleteHandler(product._id)}
                        disabled={isDeleting}
                        className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-md disabled:opacity-50"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!products?.products || products.products.length === 0) && (
            <div className="text-center py-8 text-gray-500">No products found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
