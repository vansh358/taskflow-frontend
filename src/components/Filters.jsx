export default function Filters({ filters, onChange }) {
  const handle = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="filters">
      <input
        className="search-input"
        name="search"
        value={filters.search}
        onChange={handle}
        placeholder="🔍 Search tasks…"
      />
      <select name="status" value={filters.status} onChange={handle}>
        <option value="all">All Status</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <select name="priority" value={filters.priority} onChange={handle}>
        <option value="all">All Priority</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}
