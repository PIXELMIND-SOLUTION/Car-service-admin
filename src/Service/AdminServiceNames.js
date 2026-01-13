import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminServiceNames = () => {
  const [serviceType, setServiceType] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);

  const serviceTypesList = ["General", "Denting", "Painting", "Custom"];

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const getServices = async () => {
    try {
      const res = await axios.get(
        "http://31.97.206.144:4072/api/admin/allservicenames"
      );
      setServices(res.data?.services || []);
    } catch (err) {
      console.error("Error fetching services:", err);
    }
  };

  useEffect(() => {
    getServices();
  }, []);

  const handleCreateServiceName = async (e) => {
    e.preventDefault();
    if (!serviceType || !serviceName) return alert("Fill all fields");

    const payload = { serviceType, serviceName };

    try {
      setLoading(true);
      await axios.post(
        "http://31.97.206.144:4072/api/admin/createservicename",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      alert("Service Name Created Successfully!");

      setServiceType("");
      setServiceName("");
      getServices();
    } catch (err) {
      alert("Failed to create service name");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = services.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="p-6 bg-teal-50 min-h-screen">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">Service Names Management</h2>

      {/* Form Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-teal-700 mb-4">Create Service Name</h3>

        <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleCreateServiceName}>

          {/* Service Type */}
          <div>
            <label className="block text-teal-700 font-medium mb-1">Service Type</label>
            <select
              className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-teal-500"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              required
            >
              <option value="">-- Select Service Type --</option>
              {serviceTypesList.map((type, i) => (
                <option key={i} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Service Name */}
          <div>
            <label className="block text-teal-700 font-medium mb-1">Service Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter service name"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition"
              disabled={loading}
            >
              {loading ? "Saving..." : "Create Service Name"}
            </button>
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="bg-teal-600 p-4">
          <h5 className="text-white text-lg font-semibold">All Service Names</h5>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-teal-700 text-white">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Service Type</th>
                <th className="p-3">Service Name</th>
                <th className="p-3">Created At</th>
              </tr>
            </thead>

            <tbody>
              {currentData.length ? (
                currentData.map((srv, index) => (
                  <tr key={srv._id} className="border-b hover:bg-teal-100">
                    <td className="p-3">{start + index + 1}</td>
                    <td className="p-3">{srv.serviceType}</td>
                    <td className="p-3">{srv.serviceName}</td>
                    <td className="p-3">{new Date(srv.createdAt).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-6 text-center text-gray-500" colSpan="4">
                    No service names found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <button
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded ${
            currentPage === 1
              ? "bg-gray-300"
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        >
          Previous
        </button>

        <span className="font-semibold text-teal-700">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded ${
            currentPage === totalPages
              ? "bg-gray-300"
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminServiceNames;
