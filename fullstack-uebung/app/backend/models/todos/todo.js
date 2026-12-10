/**
 * Created by Syed Afzal
 */
const mongoose = require("mongoose");

const Todo = mongoose.model("Todo", {
  completed: {
    type: Boolean,
    default: false,
  },
  text: {
    type: String,
    trim: true,
    required: true,
  },
});

module.exports = { Todo };
