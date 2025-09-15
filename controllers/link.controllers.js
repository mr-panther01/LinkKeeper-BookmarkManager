import Link from "../models/link.model.js";

export const createLink = async (req, res) => {
  const { userId, url, title, description, tags } = req.body;
  console.log(req.body);
  try {
    if (!userId || !url || !title || !description || !tags) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newLink = Link.create({ userId, url, title, description, tags });
    res.status(201).json(newLink);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getLinks = async (req, res) => {
  const { userId } = req.params;
  try {
    const links = await Link.find({ userId });
    res.status(200).json(links);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  } 
};

