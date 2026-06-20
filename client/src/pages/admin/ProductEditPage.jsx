import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { 
  useGetProductDetailsQuery, 
  useUpdateProductMutation,
  useUploadProductImageMutation
} from '../../redux/slices/productsApiSlice';
import { useGetCategoriesQuery } from '../../redux/slices/categoriesApiSlice';

const ProductEditPage = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [sku, setSku] = useState('');
  const [images, setImages] = useState([]);
  const [fertilizerType, setFertilizerType] = useState('Organic');
  const [errors, setErrors] = useState({});

  const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);
  const { data: categories } = useGetCategoriesQuery();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [uploadProductImage, { isLoading: isUploading }] = useUploadProductImageMutation();

  useEffect(() => {
    if (product) {
      setProductName(product.productName);
      setPrice(product.price);
      setDescription(product.description);
      setBrand(product.brand);
      setCategory(product.category?._id || product.category); // Handle populated category
      setStock(product.stock);
      setSku(product.SKU);
      setFertilizerType(product.fertilizerType || 'Organic');
      setImages(product.images || []);
    }
  }, [product]);

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res.message);
      setImages([...images, { url: res.image, public_id: 'local' }]);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!productName || !productName.trim()) {
      newErrors.productName = 'Product name is required';
    }
    if (price === undefined || price === null || price === '') {
      newErrors.price = 'Price is required';
    } else if (Number(price) < 0) {
      newErrors.price = 'Price cannot be negative';
    }
    if (stock === undefined || stock === null || stock === '') {
      newErrors.stock = 'Stock quantity is required';
    } else if (Number(stock) < 0) {
      newErrors.stock = 'Stock cannot be negative';
    } else if (!Number.isInteger(Number(stock))) {
      newErrors.stock = 'Stock must be an integer';
    }
    if (!sku || !sku.trim()) {
      newErrors.sku = 'SKU is required';
    }
    if (!category) {
      newErrors.category = 'Category is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix validation errors');
      return;
    }

    try {
      await updateProduct({
        productId,
        productName: productName.trim(),
        price: Number(price),
        description: description.trim(),
        brand: brand.trim(),
        category,
        stock: Number(stock),
        SKU: sku.trim(),
        fertilizerType,
        images,
      }).unwrap();
      toast.success('Product updated');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading product...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate('/admin/products')}
          className="text-primary hover:underline font-medium"
        >
          &larr; Back to Products
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Product</h2>

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input
              type="text"
              className={`w-full p-3 border rounded-md focus:ring-2 ${errors.productName ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:border-primary'}`}
              value={productName}
              onChange={(e) => {
                setProductName(e.target.value);
                if (errors.productName) setErrors({ ...errors, productName: null });
              }}
              required
            />
            {errors.productName && <p className="text-red-500 text-xs mt-1">{errors.productName}</p>}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className={`w-full p-3 border rounded-md focus:ring-2 ${errors.price ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:border-primary'}`}
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (errors.price) setErrors({ ...errors, price: null });
                }}
                required
              />
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input
                type="number"
                min="0"
                step="1"
                className={`w-full p-3 border rounded-md focus:ring-2 ${errors.stock ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:border-primary'}`}
                value={stock}
                onChange={(e) => {
                  setStock(e.target.value);
                  if (errors.stock) setErrors({ ...errors, stock: null });
                }}
                required
              />
              {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
              <input
                type="text"
                className={`w-full p-3 border rounded-md focus:ring-2 ${errors.sku ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:border-primary'}`}
                value={sku}
                onChange={(e) => {
                  setSku(e.target.value);
                  if (errors.sku) setErrors({ ...errors, sku: null });
                }}
              />
              {errors.sku && <p className="text-red-500 text-xs mt-1">{errors.sku}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className={`w-full p-3 border rounded-md focus:ring-2 ${errors.category ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:border-primary'}`}
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) setErrors({ ...errors, category: null });
              }}
              required
            >
              <option value="">Select Category</option>
              {categories?.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fertilizer Type</label>
            <select
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              value={fertilizerType}
              onChange={(e) => setFertilizerType(e.target.value)}
              required
            >
              <option value="Organic">Organic</option>
              <option value="Inorganic">Inorganic</option>
              <option value="Biofertilizer">Biofertilizer</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Images</label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {images.map((img, index) => (
                <div key={index} className="relative">
                  <img src={img.url} alt="product" className="h-20 w-20 object-cover rounded" />
                  <button type="button" onClick={() => removeImage(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">x</button>
                </div>
              ))}
            </div>
            <input
              type="file"
              onChange={uploadFileHandler}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            />
            {isUploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary h-32"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isUpdating}
            className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors font-bold text-lg disabled:bg-gray-400"
          >
            {isUpdating ? 'Updating...' : 'Update Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductEditPage;
