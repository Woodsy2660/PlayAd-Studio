import { useState, useRef } from "react";

export default function FileUpload({ value, onChange }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      onChange(e.target.result);
      setFileName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onChange(null);
    setFileName(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  if (value) {
    return (
      <div className="border-2 border-secondary rounded-xl h-[120px] flex items-center justify-center gap-4 bg-teal-light">
        <img
          src={value}
          alt="Logo preview"
          className="h-16 w-16 object-contain rounded"
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-primary">
            {fileName || "Logo uploaded"}
          </span>
          <button
            onClick={handleRemove}
            className="text-xs text-error hover:underline mt-1 flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-xs">close</span>
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`border-2 border-dashed rounded-xl h-[120px] flex flex-col items-center justify-center cursor-pointer transition-colors group ${
        isDragging
          ? "border-accent bg-accent/5"
          : "border-secondary bg-slate-50 hover:bg-slate-100"
      }`}
    >
      <span className="material-symbols-outlined text-secondary text-3xl mb-1 transition-transform group-active:scale-90">upload</span>
      <span className="text-secondary font-semibold text-sm">Upload your logo</span>
      <p className="text-[10px] text-outline mt-1 uppercase tracking-tighter">PNG, SVG up to 5MB</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
