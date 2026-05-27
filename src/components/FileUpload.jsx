import { useRef, useState } from 'react';

export default function FileUpload({
  name,
  accept,
  multiple = false,
  required = false,
  hint,
  showEncryption = true,
  onChange,
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileNames, setFileNames] = useState('');

  const updateFiles = (files) => {
    if (!files?.length) {
      setFileNames('');
      onChange?.(null);
      return;
    }
    const names = Array.from(files)
      .map((f) => f.name)
      .join(', ');
    setFileNames(names);
    onChange?.(files);
  };

  const handleChange = (e) => updateFiles(e.target.files);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length && inputRef.current) {
      inputRef.current.files = e.dataTransfer.files;
      updateFiles(e.dataTransfer.files);
    }
  };

  return (
    <div
      className={`file-upload-zone${dragOver ? ' dragover' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        required={required}
        onChange={handleChange}
      />
      <p>{hint || 'Drag & drop or click to upload'}</p>
      {fileNames && <p className="file-name-display">{fileNames}</p>}
      {showEncryption && (
        <p className="encryption-note">
          Files are encrypted in transit. Secure cloud storage via institutional providers (integration placeholder).
        </p>
      )}
    </div>
  );
}
