import React, { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, editingTask, cancelEdit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [touched, setTouched] = useState({ title: false });

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
    setTouched({ title: false });
  }, [editingTask]);

  const titleError = !title.trim() && touched.title ? "Title is required" : "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (titleError) return; // extra safety
    onSubmit({ title: title.trim(), description });
  };

  const handleBlur = () => {
    setTouched({ title: true });
  };

  const isFormValid = title.trim() !== "";

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <input
          type="text"
          placeholder="Title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleBlur}
          className={titleError ? "error" : ""}
          aria-invalid={!!titleError}
          aria-describedby={titleError ? "title-error" : undefined}
        />
        {titleError && (
          <span id="title-error" className="error-message" role="alert">
            {titleError}
          </span>
        )}
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button type="submit" disabled={!isFormValid}>
          {editingTask ? "Update" : "Add"}
        </button>
        {editingTask && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;