import { useState, useMemo } from 'react';
import { FaRobot, FaExclamationTriangle, FaCheckCircle, FaSpinner, FaBoxes, FaArrowUp, FaChartLine } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useGetProductsQuery, useUpdateProductMutation } from '../../redux/slices/productsApiSlice';

const AIStockManagementPage = () => {
  const { data: productsData, isLoading, error, refetch } = useGetProductsQuery({});
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [aiReport, setAiReport] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingText, setLoadingText] = useState('AI is running forecast...');

  const lowStockThreshold = 50;

  // Retrieve products array safely
  const products = useMemo(() => {
    return productsData?.products || [];
  }, [productsData]);

  // Compute stock analytics
  const analytics = useMemo(() => {
    if (products.length === 0) return { total: 0, outOfStock: 0, lowStock: 0, healthScore: 100 };
    
    let outOfStock = 0;
    let lowStock = 0;
    
    products.forEach(p => {
      if (p.stock === 0) {
        outOfStock++;
        lowStock++;
      } else if (p.stock < lowStockThreshold) {
        lowStock++;
      }
    });

    const healthScore = Math.round(((products.length - lowStock) / products.length) * 100);
    return {
      total: products.length,
      outOfStock,
      lowStock,
      healthScore
    };
  }, [products]);

  // Trigger seasonal demand forecasting with our backend AI advisor
  const handleAIForecast = async () => {
    setLoadingAI(true);
    setLoadingText('Aggregating low stock inventory levels...');

    // Extract low stock items to send a highly precise agronomic payload
    const lowStockDetails = products
      .filter(p => p.stock < lowStockThreshold)
      .slice(0, 8)
      .map(p => `${p.productName} (Stock: ${p.stock})`)
      .join(', ');

    const promptMessage = `Provide a comprehensive agricultural demand forecast and stock recommendation for my fertilizer and pesticide shop. Here is my current critical inventory that is low: ${lowStockDetails || 'All items are currently at healthy levels.'}. Evaluate current seasonal sowing requirements and provide clear actionable restocking instructions.`;

    try {
      setLoadingText('Consulting crop seasonality charts...');
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: promptMessage,
          history: []
        })
      });
      const data = await res.json();
      setAiReport(data.text);
      toast.success('AI Seasonal Stock Forecast completed!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to retrieve AI forecast');
    } finally {
      setLoadingAI(false);
    }
  };

  // Perform database update for a single item restock
  const restockItem = async (product, amount) => {
    const newStock = product.stock + amount;
    try {
      await updateProduct({
        productId: product._id,
        productName: product.productName,
        price: product.price,
        description: product.description,
        brand: product.brand,
        category: product.category?._id || product.category,
        stock: newStock,
        SKU: product.SKU,
        fertilizerType: product.fertilizerType,
        images: product.images
      }).unwrap();
      toast.success(`Restocked ${product.productName} (+${amount} units)`);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error || 'Failed to update stock');
    }
  };

  // Bulk optimize: auto restock all critical items under threshold in one click!
  const bulkAIOptimizer = async () => {
    const lowItems = products.filter(p => p.stock < lowStockThreshold);
    if (lowItems.length === 0) {
      toast.info('All products are already at healthy stock levels!');
      return;
    }

    if (window.confirm(`AI Optimizer will restock ${lowItems.length} low-stock items. Proceed?`)) {
      let successCount = 0;
      for (const product of lowItems) {
        const restockAmount = product.stock === 0 ? 150 : product.stock < 30 ? 100 : 50;
        try {
          await updateProduct({
            productId: product._id,
            productName: product.productName,
            price: product.price,
            description: product.description,
            brand: product.brand,
            category: product.category?._id || product.category,
            stock: product.stock + restockAmount,
            SKU: product.SKU,
            fertilizerType: product.fertilizerType,
            images: product.images
          }).unwrap();
          successCount++;
        } catch (err) {
          console.error(`Failed to bulk update ${product.productName}:`, err);
        }
      }
      toast.success(`AI Bulk Restock completed! Successfully optimized ${successCount} products.`);
      refetch();
    }
  };

  if (isLoading) return <div className="text-center py-16 text-xl">Loading Inventory Systems...</div>;
  if (error) return <div className="text-center py-16 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div className="font-sans">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800 flex items-center space-x-3">
            <FaRobot className="text-orange-500" />
            <span>AI Stock Optimizer</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1">Smart inventory health analysis, crop seasonality demand forecasting, and one-click database restocking.</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button
            onClick={bulkAIOptimizer}
            disabled={isUpdating}
            className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-5 py-3 rounded-lg shadow hover:from-orange-600 hover:to-amber-700 transition-all font-bold text-sm flex items-center space-x-2 active:scale-95"
          >
            <FaRobot />
            <span>AI Quick-Restock All Low Items</span>
          </button>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-primary">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Monitored Items</p>
              <h3 className="text-2xl font-black text-gray-800">{analytics.total}</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-full">
              <FaBoxes size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Low Stock Alerts</p>
              <h3 className="text-2xl font-black text-yellow-600">{analytics.lowStock}</h3>
            </div>
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-full">
              <FaExclamationTriangle size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Out of Stock</p>
              <h3 className="text-2xl font-black text-red-600">{analytics.outOfStock}</h3>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-full">
              <FaExclamationTriangle size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Inventory Health Score</p>
              <h3 className={`text-2xl font-black ${analytics.healthScore > 80 ? 'text-green-600' : analytics.healthScore > 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                {analytics.healthScore}%
              </h3>
            </div>
            <div className={`p-3 rounded-full ${analytics.healthScore > 80 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
              <FaChartLine size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Product Stock Inventory Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Products Stock Monitored</h3>
              <span className="text-xs font-semibold text-gray-500">Threshold: &lt; {lowStockThreshold} units</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-500 border-b border-gray-100 text-sm">
                    <th className="px-6 py-3.5 font-bold">Product</th>
                    <th className="px-6 py-3.5 font-bold">Category</th>
                    <th className="px-6 py-3.5 font-bold">Current Stock</th>
                    <th className="px-6 py-3.5 font-bold">AI Suggestion</th>
                    <th className="px-6 py-3.5 font-bold text-right">Quick Restock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => {
                    const isOutOfStock = p.stock === 0;
                    const isCritical = p.stock > 0 && p.stock < 30;
                    const isLow = p.stock >= 30 && p.stock < lowStockThreshold;
                    
                    let suggestionBlock = {};
                    if (isOutOfStock) {
                      suggestionBlock = { label: 'Out of Stock - Restock 150', color: 'bg-red-50 text-red-700 border-red-200', amount: 150 };
                    } else if (isCritical) {
                      suggestionBlock = { label: 'Critical Level - Restock 100', color: 'bg-orange-50 text-orange-700 border-orange-200', amount: 100 };
                    } else if (isLow) {
                      suggestionBlock = { label: 'Low Stock - Restock 50', color: 'bg-yellow-50 text-yellow-700 border-yellow-200', amount: 50 };
                    } else {
                      suggestionBlock = { label: 'Healthy - Maintain', color: 'bg-green-50 text-green-700 border-green-200', amount: 0 };
                    }

                    return (
                      <tr key={p._id} className="hover:bg-gray-50/30 transition-colors text-sm">
                        <td className="px-6 py-4 flex items-center space-x-3">
                          {p.images && p.images[0]?.url && (
                            <img
                              src={p.images[0].url}
                              alt={p.productName}
                              className="w-10 h-10 object-cover rounded-lg border shadow-sm bg-white"
                            />
                          )}
                          <div className="font-semibold text-gray-800 line-clamp-1 max-w-[200px]" title={p.productName}>
                            {p.productName}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {p.category?.name || p.category || 'N/A'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-extrabold text-sm ${isOutOfStock ? 'text-red-600' : isCritical ? 'text-orange-500' : 'text-gray-700'}`}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${suggestionBlock.color}`}>
                            {suggestionBlock.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {suggestionBlock.amount > 0 ? (
                            <button
                              onClick={() => restockItem(p, suggestionBlock.amount)}
                              disabled={isUpdating}
                              className="bg-primary hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-md shadow-sm transition-all active:scale-95 flex items-center space-x-1 ml-auto"
                            >
                              <FaArrowUp />
                              <span>Restock +{suggestionBlock.amount}</span>
                            </button>
                          ) : (
                            <span className="text-green-500 flex items-center justify-end space-x-1 text-xs font-bold">
                              <FaCheckCircle />
                              <span>Good</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: AI Seasonal Forecasting Assistant Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sticky top-24">
            <div className="flex items-center space-x-2 text-primary-dark font-extrabold mb-4 border-b pb-3">
              <FaRobot className="text-orange-500" size={22} />
              <h3 className="text-lg">Seasonal AI Demand Forecast</h3>
            </div>
            
            <p className="text-gray-600 text-xs leading-relaxed mb-6">
              Evaluation of sowing patterns, weather parameters, and historical sales trends. Click the button below to formulate an optimized agronomic restock pipeline using AI.
            </p>

            <button
              onClick={handleAIForecast}
              disabled={loadingAI}
              className="w-full bg-primary text-white font-bold py-3.5 px-4 rounded-xl shadow hover:bg-green-700 transition-all flex items-center justify-center space-x-2 active:scale-95 disabled:bg-gray-300"
            >
              {loadingAI ? (
                <>
                  <FaSpinner className="animate-spin text-white" />
                  <span className="text-xs truncate">{loadingText}</span>
                </>
              ) : (
                <>
                  <FaRobot />
                  <span>Run Seasonal AI Forecast</span>
                </>
              )}
            </button>

            {/* AI Response Output Block */}
            {aiReport ? (
              <div className="mt-6 bg-green-50/50 border border-green-100 rounded-xl p-4 max-h-80 overflow-y-auto">
                <div className="text-xs font-black text-green-800 uppercase mb-2 tracking-wider">AI Forecast Report:</div>
                <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line prose">
                  {aiReport.split('**').map((part, idx) => idx % 2 === 1 ? <strong key={idx} className="font-extrabold text-primary-dark">{part}</strong> : part)}
                </div>
              </div>
            ) : (
              <div className="mt-6 border border-dashed border-gray-200 rounded-xl p-8 text-center text-gray-400 text-xs flex flex-col items-center space-y-2">
                <FaBoxes size={30} className="text-gray-300" />
                <span>No forecast generated yet. Run the forecast above to generate recommendations.</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AIStockManagementPage;
