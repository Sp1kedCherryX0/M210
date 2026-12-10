const express = require("express");
const serverResponses = require("../utils/helpers/responses");
const messages = require("../config/messages");
const { Todo } = require("../models/todos/todo");

const routes = (app) => {
  const router = express.Router();

  router.post("/todos", (req, res) => {
    const todo = new Todo({
      // Express 5 leaves req.body undefined for requests without a JSON body;
      // the model then rejects the missing text (400).
      text: req.body?.text,
    });

    todo
      .save()
      .then((result) => {
        serverResponses.sendSuccess(res, messages.SUCCESSFUL, result);
      })
      .catch((e) => {
        serverResponses.sendError(res, messages.BAD_REQUEST, e);
      });
  });

  // Persist the completion state; older todos without this field remain unchecked.
  router.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const completed = req.body?.completed;

    if (!/^[a-f0-9]{24}$/i.test(id) || typeof completed !== "boolean") {
      return serverResponses.sendError(res, messages.BAD_REQUEST);
    }

    try {
      const todo = await Todo.findByIdAndUpdate(
        id,
        { $set: { completed } },
        { returnDocument: "after", runValidators: true }
      );
      if (!todo) {
        return serverResponses.sendError(res, messages.NOT_FOUND);
      }
      return serverResponses.sendSuccess(res, messages.SUCCESSFUL_UPDATE, todo);
    } catch (e) {
      console.error("Todo update failed:", e);
      return serverResponses.sendError(res, messages.INTERNAL_SERVER_ERROR);
    }
  });

  router.get("/", (req, res) => {
    Todo.find({}, { __v: 0 })
      .then((todos) => {
        serverResponses.sendSuccess(res, messages.SUCCESSFUL, todos);
      })
      .catch((e) => {
        serverResponses.sendError(res, messages.BAD_REQUEST, e);
      });
  });

  //it's a prefix before api it is useful when you have many modules and you want to
  //differentiate b/w each module you can use this technique
  app.use("/api", router);
};
module.exports = routes;
