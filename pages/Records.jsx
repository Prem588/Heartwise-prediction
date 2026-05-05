import { useState } from "react";
import { Search, Download, Filter, ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";
import { mockPatients } from "../data/mockPatients";
import { motion } from "framer-motion";

const Records = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredPatients = mockPatients.filter(p => {
    const matchesSearch = p.age.toString().includes(searchTerm) || p.gender.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "All" || p.risk === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Patient Records</h1>
        <p className="text-slate-600 dark:text-slate-400">Manage and export historical prediction data</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by age or gender..."
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary outline-hidden transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <select 
            className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All Risks</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-[32px] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Age / Gender</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Clinical Stats</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Symptoms</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Risk Level</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-400">#{patient.id.toString().padStart(4, '0')}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold">{patient.age} Yrs</div>
                    <div className="text-xs text-slate-500">{patient.gender}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">Chol: <span className="font-medium">{patient.cholesterol}</span></div>
                    <div className="text-sm">BP: <span className="font-medium">{patient.bp}</span></div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {patient.cp}, {patient.ecg}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      patient.risk === "High" ? "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400" :
                      patient.risk === "Medium" ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400" :
                      "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                    }`}>
                      {patient.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreVertical size={18} className="text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredPatients.length === 0 && (
          <div className="p-12 text-center text-slate-500">
            No patient records found matching your criteria.
          </div>
        )}

        <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">Showing {filteredPatients.length} of {mockPatients.length} records</span>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-50" disabled><ChevronLeft size={16} /></button>
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-50" disabled><ChevronRight size={16} /></button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Records;
