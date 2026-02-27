import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import MessageList from './pages/MessageList';
import MessageView from './pages/MessageView';
import MessageForm from './pages/MessageForm';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout title="Messages : View all"><MessageList /></Layout>} />
      <Route path="/create" element={<Layout title="Messages : Create"><MessageForm /></Layout>} />
      <Route path="/modify/:id" element={<Layout title="Messages : Edit"><MessageForm /></Layout>} />
      <Route path="/:id" element={<Layout title="Messages : View"><MessageView /></Layout>} />
      <Route path="*" element={<Layout title="404 - Not Found"><NotFound /></Layout>} />
    </Routes>
  );
}

export default App;

