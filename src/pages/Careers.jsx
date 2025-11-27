import React from "react";
import { Link } from "react-router-dom";  // <-- IMPORTANT

const Careers = () => {
  return (
    <div className="bg-gray-100 min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-green-700 text-center mb-6">
          Career Opportunities at FreshMart
        </h1>

        <p className="text-center text-gray-600 text-lg mb-10">
          Join our growing team and be part of a fresh, community-driven grocery experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Job Card 1 */}
          <div className="p-6 bg-white shadow-md rounded-lg border-t-4 border-green-600">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Store Manager</h2>
            <p className="text-gray-600 mb-4">
              Looking for an experienced manager to oversee daily store operations and lead a talented team.
            </p>
            <Link
              to="/apply"
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 inline-block"
            >
              Apply Now
            </Link>
          </div>

          {/* Job Card 2 */}
          <div className="p-6 bg-white shadow-md rounded-lg border-t-4 border-green-600">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Cashier</h2>
            <p className="text-gray-600 mb-4">
              Friendly and energetic cashiers needed for full-time and part-time roles.
            </p>
            <Link
              to="/apply"
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 inline-block"
            >
              Apply Now
            </Link>
          </div>

          {/* Job Card 3 */}
          <div className="p-6 bg-white shadow-md rounded-lg border-t-4 border-green-600">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Delivery Driver</h2>
            <p className="text-gray-600 mb-4">
              Join our delivery team to help customers receive groceries on time and with care.
            </p>
            <Link
              to="/apply"
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 inline-block"
            >
              Apply Now
            </Link>
          </div>

          {/* Job Card 4 */}
          <div className="p-6 bg-white shadow-md rounded-lg border-t-4 border-green-600">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Warehouse Assistant</h2>
            <p className="text-gray-600 mb-4">
              Help manage inventory, restock items, and prepare orders for delivery.
            </p>
            <Link
              to="/apply"
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 inline-block"
            >
              Apply Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Careers;
