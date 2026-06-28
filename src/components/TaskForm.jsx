import { useState, useEffect } from "react";

const EMPTY = { title: "", description: "", status: "todo", priority: "medium", dueDate: "" };

export default function TaskForm({ onSubmit, onCancel, initial }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || "",
        description: initial.description || "",
        status: initial.status || "todo",
        priority: initial.priority || "medium",
        dueDate: initial.dueDate ? initial.dueDate.slice(0, 10) : "",
      });
    }
  }, [initial]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    else if (form.title.trim().length < 2) errs.title = "Title must be at least 2 characters";
    else if (form.title.length > 100) errs.title = "Title cannot exceed 100 characters";
    if (form.description.length > 500) errs.description = "Description cannot exceed 500 characters";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm(EMPTY);
      setErrors({});
    } catch (err) {
      setErrors({ api: err.response?.data?.message || "Something went wrong" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {errors.api && <div className="form-error-banner">{errors.api}</div>}

      <div className="form-group">
        <label htmlFor="title">Title <span className="required">*</span></label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          className={errors.title ? "input-error" : ""}
          autoFocus
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add details (optional)"
          rows={3}
          className={errors.description ? "input-error" : ""}
        />
        <span className="char-count">{form.description.length}/500</span>
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving…" : initial ? "Save Changes" : "Add Task"}
        </button>
      </div>
    </form>
  );
}
