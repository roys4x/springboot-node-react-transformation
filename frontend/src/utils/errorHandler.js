/**
 * Extract error message from API response
 * @param {Error} error - The error object from API call
 * @returns {string} - User-friendly error message
 */
export const extractErrorMessage = (error) => {
  if (error.response) {
    // Server responded with error status
    const { data, status } = error.response;
    
    // Handle validation errors (400)
    if (status === 400 && data.errors) {
      // Extract field-level validation errors
      const fieldErrors = data.errors
        .map((err) => `${err.field}: ${err.message}`)
        .join(', ');
      return fieldErrors || data.message || 'Validation failed';
    }
    
    // Handle other server errors
    if (data.message) {
      return data.message;
    }
    
    // Fallback based on status code
    switch (status) {
      case 404:
        return 'Resource not found';
      case 500:
        return 'Internal server error';
      case 401:
        return 'Unauthorized - Please log in';
      case 403:
        return 'Forbidden - You do not have permission';
      default:
        return `Server error: ${status}`;
    }
  } else if (error.request) {
    // Request made but no response received
    return 'Network error - Unable to reach server';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

/**
 * Extract validation errors as field-specific object
 * @param {Error} error - The error object from API call
 * @returns {Object} - Object with field names as keys and error messages as values
 */
export const extractValidationErrors = (error) => {
  const errors = {};
  
  if (error.response && error.response.status === 400 && error.response.data.errors) {
    error.response.data.errors.forEach((err) => {
      errors[err.field] = err.message;
    });
  }
  
  return errors;
};

/**
 * Check if error is a validation error
 * @param {Error} error - The error object from API call
 * @returns {boolean} - True if validation error, false otherwise
 */
export const isValidationError = (error) => {
  return error.response && error.response.status === 400 && error.response.data.errors;
};

/**
 * Check if error is a network error
 * @param {Error} error - The error object from API call
 * @returns {boolean} - True if network error, false otherwise
 */
export const isNetworkError = (error) => {
  return !error.response && error.request;
};

export default {
  extractErrorMessage,
  extractValidationErrors,
  isValidationError,
  isNetworkError,
};
