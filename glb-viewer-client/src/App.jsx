import { useEffect, useState } from "react";
import axios from "axios";
import Viewer from "./Viewer";
import Upload from "./Upload";

function App() {
  const [models, setModels] = useState([]);

  const fetchModels = () => {
    axios
      .get("http://localhost:5000/api/models")
      .then((res) => setModels(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchModels();
  }, []);

  return (
    <div>
      <h1>GLB Viewer</h1>

      <Upload onUploadSuccess={fetchModels} />

      {models.map((model) => (
        <div key={model._id}>
          <h3>{model.name}</h3>
          <Viewer url={model.fileUrl} />
        </div>
      ))}
    </div>
  );
}

export default App;