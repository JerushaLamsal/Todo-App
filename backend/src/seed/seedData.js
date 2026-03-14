import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDatabase from "../config/db.js";
import User from "../models/User.js";
import Project from "../models/Project.js";
import Task from "../models/Task.js";

dotenv.config();

const runSeed = async () => {
  await connectDatabase();

  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Task.deleteMany({})]);

  const user = await User.create({
    name: "Demo User",
    email: "demo@todo.dev",
    password: "password123",
  });

  const project = await Project.create({
    user: user._id,
    name: "Portfolio Build",
    description: "Build portfolio-grade Todo app",
    color: "#198754",
  });

  const now = new Date();

  await Task.create([
    {
      user: user._id,
      project: project._id,
      title: "Design dashboard UI",
      description: "Create task cards and sidebar layout",
      priority: "High",
      status: "Pending",
      dueDate: new Date(now.getTime() + 86400000),
      reminderAt: new Date(now.getTime() + 3600000),
      order: 1,
    },
    {
      user: user._id,
      project: project._id,
      title: "Ship authentication flow",
      description: "Implement JWT auth and protected routes",
      priority: "Medium",
      status: "Completed",
      dueDate: new Date(now.getTime() - 86400000),
      order: 2,
    },
  ]);

  console.log("Seed data created");
  await mongoose.connection.close();
};

runSeed().catch((error) => {
  console.error(error);
  process.exit(1);
});
