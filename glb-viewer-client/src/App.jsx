import { useEffect, useState } from "react";
import axios from "axios";
import Viewer from "./Viewer";

function App() {
  const [models, setModels] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/models")
      .then((res) => {
        setModels(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>GLB Viewer</h1>

      {models.length === 0 && <p>No models found</p>}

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