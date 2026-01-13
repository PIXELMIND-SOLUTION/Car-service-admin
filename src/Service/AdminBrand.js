import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminBrand = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // Fetch all brands
  const getBrands = async () => {
    try {
      const res = await axios.get(
        "http://31.97.206.144:4072/api/admin/allbrands"
      );
      if (res.data?.brands) setBrands(res.data.brands);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getBrands();
  }, []);

  // Create brand
  const handleCreateBrand = async (e) => {
    e.preventDefault();
    if (!name || !image) return alert("Please enter name and image");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);

    try {
      setLoading(true);

      await axios.post(
        "http://31.97.206.144:4072/api/admin/createbrand",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert("Brand created successfully!");
      setName("");
      setImage(null);
      getBrands();
    } catch (err) {
      alert("Error creating brand");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(brands.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = brands.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="p-6 bg-teal-50 min-h-screen">

      {/* Page Title */}
      <h2 className="text-3xl font-bold text-teal-700 mb-6">Brand Management</h2>

      {/* Create Brand Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-teal-700 mb-4">Create Brand</h3>

        <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleCreateBrand}>
          
          {/* Brand Name */}
          <div>
            <label className="block text-teal-700 font-medium mb-1">Brand Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none"
              placeholder="Enter brand name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Brand Image */}
          <div>
            <label className="block text-teal-700 font-medium mb-1">Brand Image</label>
            <input
              type="file"
              accept="image/*"
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none"
              onChange={(e) => setImage(e.target.files[0])}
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
              {loading ? "Saving..." : "Create Brand"}
            </button>
          </div>
        </form>
      </div>

      {/* Brand Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="bg-teal-600 p-4 rounded-t-lg">
          <h4 className="text-white text-lg font-semibold">All Brands</h4>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-teal-700 text-white">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Brand Image</th>
                <th className="p-3">Brand Name</th>
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((brand, index) => (
                  <tr key={brand._id} className="border-b hover:bg-teal-100">
                    <td className="p-3">{start + index + 1}</td>
                    <td className="p-3">
                      <img
                        src={brand.image}
                        alt="brand"
                        className="w-16 h-16 object-contain rounded"
                      />
                    </td>
                    <td className="p-3 font-medium text-gray-700">{brand.name}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-gray-500">
                    No brands found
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

export default AdminBrand;
