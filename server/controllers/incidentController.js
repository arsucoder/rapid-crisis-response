const { readJsonFile, writeJsonFile } = require("../data/fileHelpers");

const INCIDENTS_FILE = "incidents.json";

exports.createIncident = (req, res) => {
  try {
    const { title, description, category, location, priority, status, contactName, contactPhone } = req.body;

    if (!title || !description || !category || !location || !priority) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    const incidents = readJsonFile(INCIDENTS_FILE);

    const newIncident = {
      id: Date.now().toString(),
      title,
      description,
      category,
      location,
      priority,
      status: status || "Reported",
      contactName: contactName || "",
      contactPhone: contactPhone || "",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      createdBy: req.user.id,
      createdByName: req.user.name,
      createdByRole: req.user.role,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    incidents.push(newIncident);
    writeJsonFile(INCIDENTS_FILE, incidents);

    res.status(201).json({
      message: "Incident created successfully.",
      incident: newIncident,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error while creating the incident." });
  }
};

exports.getAllIncidents = (req, res) => {
  try {
    const incidents = readJsonFile(INCIDENTS_FILE);
    const { status, search } = req.query;

    let filteredIncidents = [...incidents];

    if (status && status !== "All") {
      filteredIncidents = filteredIncidents.filter((incident) => incident.status === status);
    }

    if (search) {
      const searchValue = search.toLowerCase();
      filteredIncidents = filteredIncidents.filter((incident) => {
        return (
          incident.title.toLowerCase().includes(searchValue) ||
          incident.description.toLowerCase().includes(searchValue) ||
          incident.location.toLowerCase().includes(searchValue) ||
          incident.category.toLowerCase().includes(searchValue)
        );
      });
    }

    filteredIncidents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(filteredIncidents);
  } catch (error) {
    res.status(500).json({ message: "Server error while loading incidents." });
  }
};

exports.getIncidentById = (req, res) => {
  try {
    const incidents = readJsonFile(INCIDENTS_FILE);
    const incident = incidents.find((item) => item.id === req.params.id);

    if (!incident) {
      return res.status(404).json({ message: "Incident not found." });
    }

    res.json(incident);
  } catch (error) {
    res.status(500).json({ message: "Server error while loading the incident." });
  }
};

exports.updateIncident = (req, res) => {
  try {
    const incidents = readJsonFile(INCIDENTS_FILE);
    const incidentIndex = incidents.findIndex((item) => item.id === req.params.id);

    if (incidentIndex === -1) {
      return res.status(404).json({ message: "Incident not found." });
    }

    const incident = incidents[incidentIndex];

    const isOwner = incident.createdBy === req.user.id;
    const isManager = req.user.role === "manager";

    if (!isOwner && !isManager) {
      return res.status(403).json({ message: "You are not allowed to update this incident." });
    }

    const updatedIncident = {
      ...incident,
      title: req.body.title || incident.title,
      description: req.body.description || incident.description,
      category: req.body.category || incident.category,
      location: req.body.location || incident.location,
      priority: req.body.priority || incident.priority,
      status: req.body.status || incident.status,
      contactName: req.body.contactName !== undefined ? req.body.contactName : incident.contactName,
      contactPhone: req.body.contactPhone !== undefined ? req.body.contactPhone : incident.contactPhone,
      image: req.file ? `/uploads/${req.file.filename}` : incident.image,
      updatedAt: new Date().toISOString(),
    };

    incidents[incidentIndex] = updatedIncident;
    writeJsonFile(INCIDENTS_FILE, incidents);

    res.json({
      message: "Incident updated successfully.",
      incident: updatedIncident,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error while updating the incident." });
  }
};

exports.deleteIncident = (req, res) => {
  try {
    const incidents = readJsonFile(INCIDENTS_FILE);
    const incident = incidents.find((item) => item.id === req.params.id);

    if (!incident) {
      return res.status(404).json({ message: "Incident not found." });
    }

    const isOwner = incident.createdBy === req.user.id;
    const isManager = req.user.role === "manager";

    if (!isOwner && !isManager) {
      return res.status(403).json({ message: "You are not allowed to delete this incident." });
    }

    const remainingIncidents = incidents.filter((item) => item.id !== req.params.id);
    writeJsonFile(INCIDENTS_FILE, remainingIncidents);

    res.json({ message: "Incident deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting the incident." });
  }
};
