import { useState } from "react";
import axios from "axios";

export default function Upload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("model", file);
    formData.append("name", name);
    formData.append("description", description);

    try {
      await axios.post("http://localhost:5000/api/models/upload", formData);
      alert("Upload successful!");

      // reset
      setFile(null);
      setName("");
      setDescription("");

      onUploadSuccess(); // refresh models
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Upload 3D Model</h2>

      <input
  type="file"
  accept=".glb"
  onChange={(e) => {
    console.log("Selected file:", e.target.files[0]);
    setFile(e.target.files[0]);
  }}
/>
      <br /><br />

      <input
        type="text"
        placeholder="Model Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <button type="submit">Upload</button>
    </form>
  );
}