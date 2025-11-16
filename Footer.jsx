import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-200 dark:bg-gray-800 mt-12 py-8">
      <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a
            href="#"
            className="hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="#"
            className="hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            <FaTwitter size={24} />
          </a>
          <a
            href="#"
            className="hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            <FaLinkedin size={24} />
          </a>
        </div>
        <p>
          &copy; {new Date().getFullYear()} Tech Opportunities Tracker. All
          rights reserved.
        </p>
        <p className="text-sm mt-1">Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;
