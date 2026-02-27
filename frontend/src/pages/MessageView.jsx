import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { getMessageById, deleteMessage } from '../services/messageService';
import { extractErrorMessage } from '../utils/errorHandler';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Alert from '../components/Alert';

const MessageView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    // Check for success message from router state
    if (location.state?.globalMessage) {
      setSuccessMessage(location.state.globalMessage);
    }
    fetchMessage();
  }, [id]);

  const fetchMessage = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMessageById(id);
      setMessage(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await deleteMessage(id);
        navigate('/', { state: { globalMessage: 'Message deleted successfully' } });
      } catch (err) {
        setError(extractErrorMessage(err));
      }
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short',
      });
    } catch (err) {
      return dateString;
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <Link to="/" className="text-blue-600 hover:text-blue-800 hover:underline">
          Back to Messages
        </Link>
      </div>
    );
  }

  if (!message) {
    return (
      <div>
        <ErrorMessage message="Message not found" />
        <Link to="/" className="text-blue-600 hover:text-blue-800 hover:underline">
          Back to Messages
        </Link>
      </div>
    );
  }

  return (
    <div>
      {successMessage && <Alert message={successMessage} type="success" />}

      <div className="flex justify-end mb-4">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 hover:underline"
        >
          Messages
        </Link>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <dl className="space-y-4">
          <div>
            <dt className="text-sm font-medium text-gray-500">ID</dt>
            <dd id="id" className="mt-1 text-sm text-gray-900">
              {message.id}
            </dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Date</dt>
            <dd id="created" className="mt-1 text-sm text-gray-900">
              {formatDate(message.created)}
            </dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Summary</dt>
            <dd id="summary" className="mt-1 text-sm text-gray-900">
              {message.summary}
            </dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Message</dt>
            <dd id="text" className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">
              {message.text}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex space-x-3">
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Delete
          </button>
          <button
            onClick={() => navigate(`/modify/${id}`)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Modify
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageView;
