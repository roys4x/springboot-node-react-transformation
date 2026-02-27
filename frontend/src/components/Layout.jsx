import PropTypes from 'prop-types';
import Navbar from './Navbar';

const Layout = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {title && (
          <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-gray-300 pb-2">
            {title}
          </h1>
        )}
        <main>{children}</main>
      </div>
    </div>
  );
};

Layout.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Layout;
