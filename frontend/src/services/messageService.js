import api from './api';

// Get all messages
export const getAllMessages = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get message by ID
export const getMessageById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Create new message
export const createMessage = async (messageData) => {
  try {
    const response = await api.post('/', messageData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update message
export const updateMessage = async (id, messageData) => {
  try {
    const response = await api.put(`/${id}`, messageData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete message
export const deleteMessage = async (id) => {
  try {
    const response = await api.delete(`/delete/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  getAllMessages,
  getMessageById,
  createMessage,
  updateMessage,
  deleteMessage,
};
