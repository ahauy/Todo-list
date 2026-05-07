import Task from "../models/Task.js";

export const getAllTasks = async (req, res) => {
  try {
    const results = await Task.aggregate([
      {$facet: {
        tasks: [{$sort: {createdAt: -1}}],
        activeCount: [{$match: {status: "active"}}, {$count: "total"}],
        completedCount: [{$match: {status: "completed"}}, {$count: "total"}],
      }}
    ]);
    const tasks = results[0].tasks
    const activeCount = results[0]?.activeCount[0]?.total || 0
    const completedCount = results[0]?.completedCount[0]?.total || 0
    res.status(200).json({tasks, activeCount, completedCount});
  } catch (error) {
    console.error("Lỗi khi gọi getAllTasks: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    const task = new Task({ title });
    const newTask = await task.save();

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Lỗi khi gọi createTask: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    const updateTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      { returnDocument : 'after' }
    );

    if (!updateTask) {
      return res.status(404).json({ message: "Nhiệm vụ không tồn tại!" });
    }

    res.status(200).json(updateTask);
  } catch (error) {
    console.error("Lỗi khi gọi updateTask: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const deleteTask = await Task.findByIdAndDelete(req.params.id)

    if(!deleteTask) {
      return res.status(404).json({ message: "Nhiệm vụ không tồn tại!" }); 
    }

    res.status(200).json(deleteTask)
  } catch (error) {
    console.error("Lỗi khi gọi deleteTask: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
}
