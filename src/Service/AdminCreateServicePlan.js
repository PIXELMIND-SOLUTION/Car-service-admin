import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminCreateServicePlan = () => {
  const [serviceId, setServiceId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [modelId, setModelId] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [variant, setVariant] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [services, setServices] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [filteredModels, setFilteredModels] = useState([]);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch service names
  const getServices = async () => {
    const res = await axios.get("http://31.97.206.144:4072/api/admin/allservicenames");
    setServices(res.data?.services || []);
  };

  // Fetch brands
  const getBrands = async () => {
    const res = await axios.get("http://31.97.206.144:4072/api/admin/allbrands");
    setBrands(res.data?.brands || res.data?.data || []);
  };

  // Fetch models
  const getModels = async () => {
    const res = await axios.get("http://31.97.206.144:4072/api/admin/allservicecars");
    setModels(res.data?.serviceCars || []);
  };

  useEffect(() => {
    getServices();
    getBrands();
    getModels();
  }, []);

  // Create plan
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId || !brandId || !modelId || !fuelType || !variant || !price)
      return alert("Please fill all required fields");

    const payload = {
      serviceId,
      description,
      brandId,
      modelId,
      fuelType,
      variant,
      price,
    };

    try {
      setLoading(true);
      await axios.post(
        "http://31.97.206.144:4072/api/admin/createserviceplan",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      alert("Service Plan Created Successfully!");
      navigate("/admin/services/serviceplans");

      setServiceId("");
      setBrandId("");
      setModelId("");
      setFuelType("");
      setVariant("");
      setPrice("");
      setDescription("");
      setFilteredModels([]);

    } catch (err) {
      alert("Failed to create service plan");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-teal-50 min-h-screen">

      <h2 className="text-3xl font-bold text-teal-700 mb-6">Create Service Plan</h2>

      <div className="bg-white p-6 rounded-lg shadow-md">

        <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleSubmit}>

          {/* Service Name */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Service Name</label>
            <select
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              required
            >
              <option value="">-- Select Service --</option>
              {services.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.serviceType} – {s.serviceName}
                </option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Brand</label>
            <select
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              value={brandId}
              onChange={(e) => {
                const id = e.target.value;
                setBrandId(id);
                setModelId("");

                const filtered = models.filter((m) => m.brandId?._id === id);
                setFilteredModels(filtered);
              }}
              required
            >
              <option value="">-- Select Brand --</option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* Model */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Model</label>
            <select
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              disabled={!brandId}
              required
            >
              <option value="">-- Select Model --</option>

              {brandId && filteredModels.length === 0 && (
                <option disabled>No models found for this brand</option>
              )}

              {filteredModels.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Fuel Type</label>
            <select
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              required
            >
              <option value="">-- Select Fuel --</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
            </select>
          </div>

          {/* Variant */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Variant</label>
            <select
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              value={variant}
              onChange={(e) => setVariant(e.target.value)}
              required
            >
              <option value="">-- Select Variant --</option>
              <option value="LOW">LOW</option>
              <option value="MID">MID</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block mb-1 text-teal-700 font-medium">Price</label>
            <input
              type="number"
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-3">
            <label className="block mb-1 text-teal-700 font-medium">Description</label>
            <textarea
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
              rows="3"
              placeholder="Enter detailed description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-3">
            <button
              className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition"
              disabled={loading}
            >
              {loading ? "Saving..." : "Create Service Plan"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AdminCreateServicePlan;
