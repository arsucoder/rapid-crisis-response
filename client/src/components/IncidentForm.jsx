function IncidentForm({
  formData,
  handleChange,
  handleFileChange,
  handleSubmit,
  buttonText,
  isEditing = false,
}) {
  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Incident Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            placeholder="Example: Fire alarm on 6th floor"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            required
          >
            <option value="">Select category</option>
            <option value="Fire">Fire</option>
            <option value="Medical">Medical</option>
            <option value="Security">Security</option>
            <option value="Evacuation">Evacuation</option>
            <option value="Utility Failure">Utility Failure</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            placeholder="Example: Lobby, Room 204, East stairwell"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            required
          >
            <option value="">Select priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Contact Name</label>
          <input
            type="text"
            name="contactName"
            value={formData.contactName}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            placeholder="Person available at the scene"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Contact Phone</label>
          <input
            type="text"
            name="contactPhone"
            value={formData.contactPhone}
            onChange={handleChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            placeholder="Emergency callback number"
          />
        </div>

        {isEditing && (
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
            >
              <option value="Reported">Reported</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Image (Optional)</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full rounded-md border border-stone-300 px-4 py-2"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="5"
          className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
          placeholder="Describe what happened, what is at risk, and what help is needed."
          required
        />
      </div>

      <button className="rounded-md bg-brand-600 px-5 py-2.5 font-medium text-white hover:bg-brand-700">
        {buttonText}
      </button>
    </form>
  );
}

export default IncidentForm;
