import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMessageById, createMessage, updateMessage } from '../services/messageService';
import { extractErrorMessage, extractValidationErrors } from '../utils/errorHandler';
import useForm from '../hooks/useForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const MessageForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // Validation function
  const validate = (values) => {
    const errors = {};
    
    if (!values.summary || values.summary.trim() === '') {
      errors.summary = 'Summary is required.';
    }
    
    if (!values.text || values.text.trim() === '') {
      errors.text = 'Message is required.';
    }
    
    return errors;
  };

  // Submit handler
  const handleFormSubmit = async (values) => {
    try {
      let savedMessage;
      if (isEditMode) {
        savedMessage = await updateMessage(id, values);
      } else {
        savedMessage = await createMessage(values);
      }
      navigate(`/${savedMessage.id}`, {
        state: { globalMessage: 'Successfully created a new message' }
      });
    } catch (error) {
      // Extract validation errors from API response
      const apiErrors = extractValidationErrors(error);
      if (Object.keys(apiErrors).length > 0) {
        setErrors(apiErrors);
      } else {
        // Generic error
        throw error;
      }
    }
  };

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    setValues,
    setErrors,
  } = useForm(
    { id: '', text: '', summary: '' },
    handleFormSubmit,
    validate
  );

  // Fetch message data for edit mode
  useEffect(() => {
    if (isEditMode) {
      const fetchMessage = async () => {
        try {
          const data = await getMessageById(id);
          setValues({
            id: data.id,
            text: data.text || '',
            summary: data.summary || '',
          });
        } catch (error) {
          const errorMsg = extractErrorMessage(error);
          alert(errorMsg);
          navigate('/');
        }
      };
      fetchMessage();
    }
  }, [id, isEditMode]);

  if (isSubmitting) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 hover:underline"
        >
          Messages
        </Link>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <form id="messageForm" onSubmit={handleSubmit}>
          {/* Summary field */}
          <div className="mb-4">
            <label
              htmlFor="summary"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Summary
            </label>
            <input
              type="text"
              id="summary"
              name="summary"
              value={values.summary}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                errors.summary
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {errors.summary && (
              <p className="mt-1 text-sm text-red-600">{errors.summary}</p>
            )}
          </div>

          {/* Message text field */}
          <div className="mb-4">
            <label
              htmlFor="text"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Message
            </label>
            <textarea
              id="text"
              name="text"
              value={values.text}
              onChange={handleChange}
              rows="5"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                errors.text
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {errors.text && (
              <p className="mt-1 text-sm text-red-600">{errors.text}</p>
            )}
          </div>

          {/* Form actions */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MessageForm;
