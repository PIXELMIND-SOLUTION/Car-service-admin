import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminServiceCars = () => {
  const [name, setName] = useState("");
  const [brandId, setBrandId] = useState("");
  const [image, setImage] = useState(null);

  const [brands, setBrands] = useState([]);
  const [serviceCars, setServiceCars] = useState([]);

  const [loading, setLoading] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // Fetch brands
  const getBrands = async () => {
    try {
      const res = await axios.get("http://31.97.206.144:4072/api/admin/allbrands");
      setBrands(res.data?.brands || []);
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  // Fetch service cars
  const getServiceCars = async () => {
    try {
      const res = await axios.get("http://31.97.206.144:4072/api/admin/allservicecars");
      setServiceCars(res.data?.serviceCars || []);
    } catch (error) {
      console.error("Error fetching service cars:", error);
    }
  };

  useEffect(() => {
    getBrands();
    getServiceCars();
  }, []);

  // Create service car
  const handleCreateServiceCar = async (e) => {
    e.preventDefault();
    if (!name || !image || !brandId) return alert("Please fill all fields!");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("brandId", brandId);
    formData.append("image", image);

    try {
      setLoading(true);
      await axios.post(
        "http://31.97.206.144:4072/api/admin/createservicecar",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert("Service Car Created Successfully!");
      setName("");
      setBrandId("");
      setImage(null);
      getServiceCars();
    } catch (error) {
      console.error(error);
      alert("Failed to create service car");
    } finally {
      setLoading(false);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(serviceCars.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = serviceCars.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="p-6 bg-teal-50 min-h-screen">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">Service Car Management</h2>

      {/* Form Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-teal-700 mb-4">Create Service Car</h3>

        <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleCreateServiceCar}>

          <div>
            <label className="block text-teal-700 font-medium mb-1">Car Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter car name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-teal-700 font-medium mb-1">Select Brand</label>
            <select
              className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-teal-500"
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
              required
            >
              <option value="">-- Select Brand --</option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-teal-700 font-medium mb-1">Car Image</label>
            <input
              type="file"
              accept="image/*"
              className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-teal-500"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>

          <div className="md:col-span-3">
            <button
              className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition"
              disabled={loading}
            >
              {loading ? "Saving..." : "Create Service Car"}
            </button>
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="bg-teal-600 p-4">
          <h3 className="text-white text-lg font-semibold">All Service Cars</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-teal-700 text-white">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Image</th>
                <th className="p-3">Car Name</th>
                <th className="p-3">Brand</th>
              </tr>
            </thead>

            <tbody>
              {currentData.length ? (
                currentData.map((car, index) => (
                  <tr key={car._id} className="border-b hover:bg-teal-100">
                    <td className="p-3">{start + index + 1}</td>

                    <td className="p-3">
                      <img
                        src={car.image}
                        alt="car"
                        className="w-16 h-16 object-contain rounded"
                      />
                    </td>

                    <td className="p-3">{car.name}</td>
                    <td className="p-3">{car.brandId?.name}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-6 text-center text-gray-500" colSpan="4">
                    No service cars found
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

export default AdminServiceCars;
