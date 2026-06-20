import { useState } from 'react';
import { toast } from 'react-toastify';
import { 
  useGetMyTicketsQuery, 
  useCreateTicketMutation 
} from '../redux/slices/ticketsApiSlice';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const SupportPage = () => {
  const { userInfo } = useSelector(state => state.auth);

  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const { data: tickets, isLoading, error, refetch } = useGetMyTicketsQuery(undefined, {
    skip: !userInfo
  });
  const [createTicket, { isLoading: isCreating }] = useCreateTicketMutation();

  if (!userInfo) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Support Center</h2>
        <p className="text-gray-600 mb-8">Please login to submit a support ticket.</p>
        <Link to="/login?redirect=/support" className="bg-primary text-white px-6 py-3 rounded-lg font-bold">
          Login Now
        </Link>
      </div>
    );
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await createTicket({ subject, description }).unwrap();
      toast.success('Ticket submitted successfully');
      setSubject('');
      setDescription('');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Support Center</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Submit a Ticket</h3>
            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary h-32"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isCreating}
                className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow hover:bg-green-700 transition-colors disabled:bg-gray-400"
              >
                {isCreating ? 'Submitting...' : 'Submit Ticket'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">My Tickets</h3>
            {isLoading ? (
              <div className="text-center py-4">Loading tickets...</div>
            ) : error ? (
              <div className="text-red-500 bg-red-50 p-4 rounded">{error?.data?.message || error.error}</div>
            ) : tickets?.length === 0 ? (
              <div className="text-center py-8 text-gray-500">You have no support tickets.</div>
            ) : (
              <div className="space-y-4">
                {tickets.map(ticket => (
                  <div key={ticket._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-gray-800">{ticket.subject}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        ticket.status === 'Closed' ? 'bg-green-100 text-green-700' : 
                        ticket.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{ticket.description}</p>
                    {ticket.adminReply && (
                      <div className="bg-gray-50 p-3 rounded border-l-4 border-primary">
                        <p className="text-sm font-bold text-gray-700 mb-1">Admin Reply:</p>
                        <p className="text-sm text-gray-600">{ticket.adminReply}</p>
                      </div>
                    )}
                    <div className="text-xs text-gray-400 mt-2">
                      Submitted on {new Date(ticket.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
