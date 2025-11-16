import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";

const AddOpportunityPage = () => {
  const [formData, setFormData] = useState({
    title: "",
    type: "Job",
    organization: "",
    description: "",
    link: "",
    tags: "",
    deadline: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend.
    // We'll just log it and reset the form.
    console.log("New Opportunity Submitted:", {
      ...formData,
      tags: formData.tags.split(",").map((tag) => tag.trim()),
    });
    alert("Opportunity submitted! (Check console)");
    setFormData({
      title: "",
      type: "Job",
      organization: "",
      description: "",
      link: "",
      tags: "",
      deadline: "",
    });
  };

  const InputField = ({
    label,
    name,
    type = "text",
    value,
    onChange,
    required = true,
    placeholder,
  }) => (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
      >
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-2">
          <FaPlusCircle className="text-primary" />
          Add New Opportunity
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField
            label="Opportunity Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Frontend Developer"
          />

          <InputField
            label="Organization"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            placeholder="e.g., Google"
          />

          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Type
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Job</option>
              <option>Internship</option>
              <option>Hackathon</option>
              <option>Challenge</option>
              <option>Scholarship</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Provide a detailed description..."
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <InputField
            label="Application Link"
            name="link"
            type="url"
            value={formData.link}
            onChange={handleChange}
            placeholder="https://..."
          />

          <InputField
            label="Tags (comma separated)"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="e.g., React, Node.js, Remote"
          />

          <InputField
            label="Deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full px-6 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary-dark transition-all text-lg"
          >
            Submit Opportunity
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddOpportunityPage;
