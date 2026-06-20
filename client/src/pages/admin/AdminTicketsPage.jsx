import { useState } from 'react';
import { toast } from 'react-toastify';
import { 
  useGetTicketsQuery, 
  useUpdateTicketMutation 
} from '../../redux/slices/ticketsApiSlice';

const AdminTicketsPage = () => {
  const { data: tickets, isLoading, error, refetch } = useGetTicketsQuery();
  const [updateTicket, { isLoading: isUpdating }] = useUpdateTicketMutation();

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [reply, setReply] = useState('');
  const [status, setStatus] = useState('');

  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    setReply(ticket.adminReply || '');
    setStatus(ticket.status);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateTicket({ 
        ticketId: selectedTicket._id, 
        adminReply: reply, 
        status 
      }).unwrap();
      toast.success('Ticket updated');
      setSelectedTicket(null);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading tickets...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Support Tickets</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                  <th className="px-6 py-4 font-medium">DATE</th>
                  <th className="px-6 py-4 font-medium">USER</th>
                  <th className="px-6 py-4 font-medium">SUBJECT</th>
                  <th className="px-6 py-4 font-medium">STATUS</th>
                  <th className="px-6 py-4 font-medium text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tickets?.map((ticket) => (
                  <tr key={ticket._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium">{ticket.user?.name}</td>
                    <td className="px-6 py-4">{ticket.subject}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        ticket.status === 'Closed' ? 'bg-green-100 text-green-700' : 
                        ticket.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => openTicket(ticket)}
                        className="text-primary hover:underline font-medium"
                      >
                        Respond
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {tickets?.length === 0 && (
              <div className="text-center py-8 text-gray-500">No support tickets found.</div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          {selectedTicket ? (
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h3 className="text-xl font-bold mb-2">Respond to Ticket</h3>
              <p className="text-sm text-gray-500 mb-4">From: {selectedTicket.user?.name} ({selectedTicket.user?.email})</p>
              
              <div className="bg-gray-50 p-3 rounded mb-4">
                <p className="font-bold text-gray-700 text-sm mb-1">{selectedTicket.subject}</p>
                <p className="text-gray-600 text-sm">{selectedTicket.description}</p>
              </div>

              <form onSubmit={submitHandler} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded focus:ring-primary focus:border-primary"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Reply</label>
                  <textarea
                    className="w-full p-2 border border-gray-300 rounded focus:ring-primary focus:border-primary h-32"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    required
                  ></textarea>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="flex-1 bg-primary text-white py-2 rounded font-bold hover:bg-green-700 transition-colors disabled:bg-gray-400"
                  >
                    {isUpdating ? 'Saving...' : 'Save & Reply'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTicket(null)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-6 text-center text-gray-500 sticky top-6">
              Select a ticket to respond
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminTicketsPage;
