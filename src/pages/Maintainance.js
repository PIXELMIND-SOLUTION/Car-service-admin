import React, { useState, useEffect } from "react";
import axios from "axios";

const MaintenanceSettings = () => {
  const [status, setStatus] = useState("false");
  const [message, setMessage] = useState(
    "We are undergoing maintenance, please try again later."
  );
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchMaintenanceStatus = async () => {
    try {
      const res = await axios.get(
        "http://31.97.206.144:4072/api/admin/maintenance-status"
      );

      if (res.data) {
        setStatus(res.data.maintenance ? "true" : "false");
        setMessage(res.data.message || message);
      }
    } catch (err) {
      console.error("Fetch failed:", err.message);
    }
  };

  useEffect(() => {
    fetchMaintenanceStatus();
  }, []);

  const saveMaintenance = async () => {
    setLoading(true);
    setSaved(false);

    try {
      await axios.post(
        "http://31.97.206.144:4072/api/admin/setmaintenance",
        { status, message },
        { headers: { "Content-Type": "application/json" } }
      );

      setSaved(true);
    } catch (err) {
      alert("Failed: " + err.message);
    } finally {
      setLoading(false);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-teal-50 p-6 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="p-6 text-white bg-gradient-to-r from-teal-600 via-teal-500 to-teal-400">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <i className="bi bi-wrench-adjustable-circle text-3xl"></i>
            Maintenance Mode
          </h2>
        </div>

        {/* Content */}
        <div className="p-6 bg-white">

          {/* Status */}
          <div className="mb-5">
            <label className="block font-semibold text-teal-700 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="false">🟢 LIVE (OFF)</option>
              <option value="true">🔴 MAINTENANCE (ON)</option>
            </select>
            <p className="text-gray-500 text-sm mt-1">
              Turning <strong>ON</strong> shows the maintenance screen.
            </p>
          </div>

          {/* Message */}
          <div className="mb-5">
            <label className="block font-semibold text-teal-700 mb-1">
              Display Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 border rounded-lg outline-none min-h-[120px] focus:ring-2 focus:ring-teal-500"
            ></textarea>
          </div>

          {/* Preview */}
          <div className="mb-5 p-4 border rounded-lg bg-gradient-to-br from-orange-50 via-yellow-50 to-yellow-100 border-orange-300">
            <h6 className="font-bold text-teal-700 flex items-center mb-2">
              <i className="bi bi-tools mr-2"></i>Preview
            </h6>
            <p className="text-gray-700">{message}</p>
          </div>

          {/* Success Alert */}
          {saved && (
            <div className="mb-5 p-3 rounded-lg bg-green-100 text-green-700 font-semibold animate-fadeIn flex items-center gap-2">
              <i className="bi bi-check-circle-fill"></i>
              Maintenance settings saved!
            </div>
          )}

          {/* Save Button */}
          <button
            onClick={saveMaintenance}
            disabled={loading}
            className="w-full bg-gradient-to-r from-teal-600 to-teal-500 text-white py-3 rounded-lg font-bold shadow hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin border-2 border-white border-t-transparent rounded-full h-5 w-5"></span>
                Saving...
              </span>
            ) : (
              <>
                <i className="bi bi-save2 mr-2"></i>Save Settings
              </>
            )}
          </button>

        </div>
      </div>
    </div>
  );
};

export default MaintenanceSettings;
