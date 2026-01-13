import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminServicePlans = () => {
  const [plans, setPlans] = useState([]);

  // Filters
  const [filterService, setFilterService] = useState("");
  const [filterBrand, setFilterBrand] = useState("");
  const [filterModel, setFilterModel] = useState("");
  const [filterFuel, setFilterFuel] = useState("");
  const [filterVariant, setFilterVariant] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const getPlans = async () => {
    const res = await axios.get(
      "http://31.97.206.144:4072/api/admin/allserviceplans"
    );
    setPlans(res.data?.plans || []);
  };

  useEffect(() => {
    getPlans();
  }, []);

  // =====================================================
  // DEPENDENT FILTER LOGIC
  // =====================================================

  const filteredByService = filterService
    ? plans.filter((p) => p.serviceId?.serviceName === filterService)
    : plans;

  const filteredByBrand = filterBrand
    ? filteredByService.filter((p) => p.brandId?.name === filterBrand)
    : filteredByService;

  const filteredByModel = filterModel
    ? filteredByBrand.filter((p) => p.modelId?.name === filterModel)
    : filteredByBrand;

  const filteredByFuel = filterFuel
    ? filteredByModel.filter((p) => p.fuelType === filterFuel)
    : filteredByModel;

  const filteredPlans = filterVariant
    ? filteredByFuel.filter((p) => p.variant === filterVariant)
    : filteredByFuel;

  // Extract unique dropdown values (dependent)
  const uniqueServices = [
    ...new Set(plans.map((p) => p.serviceId?.serviceName).filter(Boolean)),
  ];

  const uniqueBrands = [
    ...new Set(filteredByService.map((p) => p.brandId?.name).filter(Boolean)),
  ];

  const uniqueModels = [
    ...new Set(filteredByBrand.map((p) => p.modelId?.name).filter(Boolean)),
  ];

  const uniqueFuelTypes = [
    ...new Set(filteredByModel.map((p) => p.fuelType).filter(Boolean)),
  ];

  const uniqueVariants = [
    ...new Set(filteredByFuel.map((p) => p.variant).filter(Boolean)),
  ];

  // Pagination
  const totalPages = Math.ceil(filteredPlans.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filteredPlans.slice(start, start + ITEMS_PER_PAGE);

  // Export CSV
  const exportCSV = () => {
    const csvRows = [
      [
        "Service",
        "Brand",
        "Model",
        "Fuel",
        "Variant",
        "Price",
        "Description",
      ],
      ...filteredPlans.map((p) => [
        p.serviceId
          ? `${p.serviceId.serviceType} - ${p.serviceId.serviceName}`
          : "N/A",
        p.brandId?.name,
        p.modelId?.name,
        p.fuelType,
        p.variant,
        p.price,
        `"${p.description}"`,
      ]),
    ];

    const csvString = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "service_plans.csv";
    a.click();
  };

  return (
    <div className="p-6 bg-teal-50 min-h-screen">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">
        Service Plans Management
      </h2>

      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-white p-4 rounded-lg shadow">

        {/* SERVICE */}
        <select
          className="p-2 border rounded"
          value={filterService}
          onChange={(e) => {
            setFilterService(e.target.value);
            setFilterBrand("");
            setFilterModel("");
            setFilterFuel("");
            setFilterVariant("");
          }}
        >
          <option value="">Service</option>
          {uniqueServices.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* BRAND */}
        <select
          className="p-2 border rounded"
          value={filterBrand}
          disabled={!filterService}
          onChange={(e) => {
            setFilterBrand(e.target.value);
            setFilterModel("");
            setFilterFuel("");
            setFilterVariant("");
          }}
        >
          <option value="">Brand</option>
          {uniqueBrands.map((b, i) => (
            <option key={i} value={b}>
              {b}
            </option>
          ))}
        </select>

        {/* MODEL */}
        <select
          className="p-2 border rounded"
          value={filterModel}
          disabled={!filterBrand}
          onChange={(e) => {
            setFilterModel(e.target.value);
            setFilterFuel("");
            setFilterVariant("");
          }}
        >
          <option value="">Model</option>
          {uniqueModels.map((m, i) => (
            <option key={i} value={m}>
              {m}
            </option>
          ))}
        </select>

        {/* FUEL */}
        <select
          className="p-2 border rounded"
          value={filterFuel}
          disabled={!filterModel}
          onChange={(e) => {
            setFilterFuel(e.target.value);
            setFilterVariant("");
          }}
        >
          <option value="">Fuel</option>
          {uniqueFuelTypes.map((f, i) => (
            <option key={i} value={f}>
              {f}
            </option>
          ))}
        </select>

        {/* VARIANT */}
        <select
          className="p-2 border rounded"
          value={filterVariant}
          disabled={!filterFuel}
          onChange={(e) => setFilterVariant(e.target.value)}
        >
          <option value="">Variant</option>
          {uniqueVariants.map((v, i) => (
            <option key={i} value={v}>
              {v}
            </option>
          ))}
        </select>

      </div>

      {/* EXPORT BUTTON */}
      <div className="my-4 flex justify-end">
        <button
          className="bg-teal-600 text-white px-4 py-2 rounded shadow hover:bg-teal-700"
          onClick={exportCSV}
        >
          Export CSV
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-teal-600 text-white">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Service</th>
              <th className="p-3 text-left">Brand</th>
              <th className="p-3 text-left">Model</th>
              <th className="p-3 text-left">Fuel</th>
              <th className="p-3 text-left">Variant</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Description</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length ? (
              currentData.map((p, index) => (
                <tr key={p._id} className="border-b hover:bg-teal-100">
                  <td className="p-3">{start + index + 1}</td>
                  <td className="p-3">
                    {p.serviceId
                      ? `${p.serviceId.serviceType} - ${p.serviceId.serviceName}`
                      : "N/A"}
                  </td>
                  <td className="p-3">{p.brandId?.name}</td>
                  <td className="p-3">{p.modelId?.name}</td>
                  <td className="p-3">{p.fuelType}</td>
                  <td className="p-3">{p.variant}</td>
                  <td className="p-3 font-semibold text-teal-700">
                    ₹{p.price}
                  </td>
                  <td className="p-3">{p.description}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="p-4 text-center text-gray-500"
                >
                  No matching service plans found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded ${
            currentPage === 1
              ? "bg-gray-300"
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        >
          Previous
        </button>

        <span className="font-medium text-teal-900">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded ${
            currentPage === totalPages
              ? "bg-gray-300"
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminServicePlans;
