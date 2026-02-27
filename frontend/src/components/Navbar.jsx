import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <a
            href="https://github.com/ultraq/thymeleaf-layout-dialect"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-bold hover:text-gray-300 transition-colors"
          >
            Thymeleaf - Layout
          </a>
          <ul className="flex space-x-4">
            <li>
              <Link
                to="/"
                className="hover:text-gray-300 transition-colors px-3 py-2 rounded-md hover:bg-gray-700"
              >
                Messages
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
