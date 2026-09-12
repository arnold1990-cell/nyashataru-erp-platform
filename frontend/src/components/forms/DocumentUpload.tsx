import { File, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";

const accepted = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];

interface Props {
  label: string;
  multiple?: boolean;
  onFilesChange: (files: File[]) => void;
}

export function DocumentUpload({ label, multiple, onFilesChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  const updateFiles = (next: File[]) => {
    const invalid = next.find((file) => !accepted.includes(file.type) || file.size > 10 * 1024 * 1024);
    if (invalid) {
      setError("Only PDF, PNG, JPG or JPEG files up to 10MB are accepted.");
      return;
    }
    setError("");
    setFiles(next);
    onFilesChange(next);
  };

  const remove = (name: string) => updateFiles(files.filter((file) => file.name !== name));

  return (
    <section className="upload-block">
      <label>{label}</label>
      <button
        className="drop-zone"
        type="button"
        onClick={() => inputRef.current?.click()}
        onDrop={(event) => {
          event.preventDefault();
          updateFiles([...(multiple ? files : []), ...Array.from(event.dataTransfer.files)]);
        }}
        onDragOver={(event) => event.preventDefault()}
      >
        <UploadCloud size={24} />
        <span>Drag files here or browse</span>
        <small>PDF, PNG, JPG, JPEG · max 10MB</small>
      </button>
      <input ref={inputRef} className="sr-only" type="file" multiple={multiple} accept=".pdf,.png,.jpg,.jpeg" onChange={(event) => updateFiles(Array.from(event.target.files || []))} />
      {error && <p className="field-error">{error}</p>}
      {files.map((file) => (
        <div className="file-row" key={file.name}>
          <File size={17} />
          <span>{file.name}</span>
          <small>{Math.ceil(file.size / 1024)} KB</small>
          <progress value={100} max={100} aria-label={`${file.name} upload progress`} />
          <button type="button" onClick={() => remove(file.name)} aria-label={`Remove ${file.name}`}><X size={15} /></button>
        </div>
      ))}
    </section>
  );
}
