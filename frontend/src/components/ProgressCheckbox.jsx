function ProgressCheckbox({
  checked,
  onChange,
  label,
  children,
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer py-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-1"
      />

      <div className={checked ? "line-through text-gray-400" : ""}>
        {children || label}
      </div>
    </label>
  );
}

export default ProgressCheckbox;