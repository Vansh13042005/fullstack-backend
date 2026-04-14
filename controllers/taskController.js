import Task from "../models/Task.js";

// ADD TASK
export const addTask = async (req, res) => {
  const task = await Task.create({
    user: req.user,
    title: req.body.title,
  });
  res.json(task);
};

// GET TASKS
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};