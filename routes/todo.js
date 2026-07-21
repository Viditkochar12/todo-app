const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { title } = req.body;

    const todo = new Todo({
      title,
      completed: false
    });

    await todo.save();

    res.json(todo);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.send("Deleted");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;