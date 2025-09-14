import React, { useState } from "react";
import { Search, Filter, Plus, ChevronUp, ChevronDown } from "lucide-react";
import AddLeadModal from "../components/AddLeadModal";
import LeadsFilter from "../components/LeadsFilter";

const LeadsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [leads, setLeads] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [showFilters, setShowFilters] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // NEW: filter states
  const [appliedFilters, setAppliedFilters] = useState({
    searchTerm: "",
    matchCondition: "AND",
    filters: [],
  });

  const handleAddLead = (leadData) => {
    const newLead = {
      ...leadData,
      id: Date.now(),
      contact: leadData.phone,
      updatedAt: new Date().toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
    setLeads([...leads, newLead]);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-gray-400" />;
    }
    return sortConfig.direction === "asc" ? (
      <ChevronUp className="w-4 h-4 text-gray-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-gray-600" />
    );
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      New: "bg-blue-100 text-blue-800",
      "Follow-Up": "bg-orange-100 text-orange-800",
      Qualified: "bg-green-100 text-green-800",
      Converted: "bg-purple-100 text-purple-800",
    };
    return `px-2 py-1 rounded-full text-xs font-medium ${
      statusStyles[status] || "bg-gray-100 text-gray-800"
    }`;
  };

  const filteredLeads = leads.filter((lead) => {
    const searchMatch =
      lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contact?.toLowerCase().includes(searchTerm.toLowerCase());

    let filterMatches = true;
    if (appliedFilters.filters.length > 0) {
      if (appliedFilters.matchCondition === "AND") {
        filterMatches = appliedFilters.filters.every((f) => {
          return (
            lead[f.field]?.toString().toLowerCase() === f.value.toLowerCase()
          );
        });
      } else {
        filterMatches = appliedFilters.filters.some((f) => {
          return (
            lead[f.field]?.toString().toLowerCase() === f.value.toLowerCase()
          );
        });
      }
    }

    return searchMatch && filterMatches;
  });

  const columns = [
    { key: "name", label: "Name" },
    { key: "contact", label: "Contact" },
    { key: "status", label: "Status" },
    { key: "qualification", label: "Qualification" },
    { key: "interestField", label: "Interest" },
    { key: "source", label: "Source" },
    { key: "assignedTo", label: "Assigned To" },
    { key: "updatedAt", label: "Updated At" },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Leads</h1>
            <p className="text-gray-600">Manage and track your leads</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="p-4">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      <LeadsFilter
        isVisible={showFilters}
        onClose={() => setShowFilters(false)}
        onApplyFilters={(filters) => setAppliedFilters(filters)}
        onClearFilters={() =>
          setAppliedFilters({
            searchTerm: "",
            matchCondition: "AND",
            filters: [],
          })
        }
      />

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort(column.key)}
                  >
                    <div className="flex items-center gap-1">
                      {column.label}
                      {getSortIcon(column.key)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-6 py-12 text-center"
                  >
                    <div className="text-gray-500">
                      <div className="mb-2">No leads found</div>
                      <div className="text-sm">
                        Try adjusting filters or add a new lead
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-blue-600 cursor-pointer hover:text-blue-800">
                        {lead.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.contact}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={getStatusBadge(lead.status)}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.qualification}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.interestField}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{lead.source}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.assignedTo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.updatedAt}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddLeadModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddLead={handleAddLead}
      />
    </div>
  );
};

export default LeadsPage;
