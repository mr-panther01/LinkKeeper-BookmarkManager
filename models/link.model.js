import mongoose from "mongoose";

const linkSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});



const Link = mongoose.model('Link', linkSchema);

export default Link;
