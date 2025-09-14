import React, { useState } from "react";
import { Search, Filter, X } from "lucide-react";

const LeadsFilter = ({
  isVisible,
  onClose,
  onApplyFilters,
  onClearFilters,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [matchCondition, setMatchCondition] = useState("AND"); // 'AND' or 'OR'
  const [filters, setFilters] = useState([
    {
      id: 1,
      field: "status",
      fieldLabel: "Status",
      value: "",
      valueLabel: "Select status",
    },
  ]);

  const filterFields = [
    { value: "status", label: "Status" },
    { value: "qualification", label: "Qualification" },
    { value: "interestField", label: "Interest Field" },
    { value: "source", label: "Source" },
    { value: "assignedTo", label: "Assigned To" },
    { value: "state", label: "State" },
    { value: "city", label: "City" },
  ];

  const filterOptions = {
    status: [
      { value: "New", label: "New" },
      { value: "Follow-Up", label: "Follow-Up" },
      { value: "Qualified", label: "Qualified" },
      { value: "Converted", label: "Converted" },
    ],
    qualification: [
      { value: "High School", label: "High School" },
      { value: "Bachelors", label: "Bachelors" },
      { value: "Masters", label: "Masters" },
      { value: "PhD", label: "PhD" },
      { value: "Other", label: "Other" },
    ],
    interestField: [
      { value: "Web Development", label: "Web Development" },
      { value: "Mobile Development", label: "Mobile Development" },
      { value: "Data Science", label: "Data Science" },
      { value: "Digital Marketing", label: "Digital Marketing" },
      { value: "UI/UX Design", label: "UI/UX Design" },
    ],
    source: [
      { value: "Website", label: "Website" },
      { value: "Social Media", label: "Social Media" },
      { value: "Email Campaign", label: "Email Campaign" },
      { value: "Cold Call", label: "Cold Call" },
      { value: "Referral", label: "Referral" },
    ],
    assignedTo: [
      { value: "John Doe", label: "John Doe" },
      { value: "Jane Smith", label: "Jane Smith" },
      { value: "Emily Davis", label: "Emily Davis" },
      { value: "Robert Johnson", label: "Robert Johnson" },
    ],
  };

  const updateFilter = (filterId, field, value) => {
    setFilters(
      filters.map((filter) => {
        if (filter.id === filterId) {
          const fieldData = filterFields.find((f) => f.value === field);
          const valueData = filterOptions[field]?.find(
            (option) => option.value === value
          );

          return {
            ...filter,
            field,
            fieldLabel: fieldData?.label || field,
            value,
            valueLabel:
              valueData?.label ||
              value ||
              `Select ${fieldData?.label?.toLowerCase()}`,
          };
        }
        return filter;
      })
    );
  };

  const addFilter = () => {
    const newFilter = {
      id: Date.now(),
      field: "status",
      fieldLabel: "Status",
      value: "",
      valueLabel: "Select status",
    };
    setFilters([...filters, newFilter]);
  };

  const removeFilter = (filterId) => {
    if (filters.length > 1) {
      setFilters(filters.filter((filter) => filter.id !== filterId));
    }
  };

  const handleClear = () => {
    setSearchTerm("");
    setMatchCondition("AND");
    setFilters([
      {
        id: 1,
        field: "status",
        fieldLabel: "Status",
        value: "",
        valueLabel: "Select status",
      },
    ]);
    onClearFilters();
  };

  const handleApply = () => {
    const activeFilters = filters.filter((filter) => filter.value !== "");
    onApplyFilters({
      searchTerm,
      matchCondition,
      filters: activeFilters,
    });
  };

  if (!isVisible) return null;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Leads Management
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4" />
              Hide Filters
            </button>
            <button
              onClick={() => {
                /* Handle add new lead */
              }}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors font-medium"
            >
              Add New Lead
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Advanced Filters
          </h3>

          {/* Match Condition */}
          <div className="mb-4">
            <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-gray-700">Match</span>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="AND"
                  checked={matchCondition === "AND"}
                  onChange={(e) => setMatchCondition(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">
                  ALL conditions (AND)
                </span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="OR"
                  checked={matchCondition === "OR"}
                  onChange={(e) => setMatchCondition(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">
                  ANY condition (OR)
                </span>
              </label>
            </div>
          </div>

          {/* Dynamic Filters */}
          <div className="space-y-4">
            {filters.map((filter, index) => (
              <div key={filter.id} className="flex items-center gap-4">
                {/* Field Selector */}
                <div className="flex-1">
                  <select
                    value={filter.field}
                    onChange={(e) =>
                      updateFilter(filter.id, e.target.value, "")
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  >
                    {filterFields.map((field) => (
                      <option key={field.value} value={field.value}>
                        {field.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Value Selector */}
                <div className="flex-1">
                  {filterOptions[filter.field] ? (
                    <select
                      value={filter.value}
                      onChange={(e) =>
                        updateFilter(filter.id, filter.field, e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    >
                      <option value="">{filter.valueLabel}</option>
                      {filterOptions[filter.field].map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={filter.value}
                      onChange={(e) =>
                        updateFilter(filter.id, filter.field, e.target.value)
                      }
                      placeholder={filter.valueLabel}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>

                {/* Remove Filter Button */}
                {filters.length > 1 && (
                  <button
                    onClick={() => removeFilter(filter.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add Filter Button */}
          <button
            onClick={addFilter}
            className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Add Filter
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleClear}
            className="px-6 py-2 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadsFilter;
