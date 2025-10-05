import { BrowserRouter, Routes, Route } from "react-router-dom";
import DataSiswa from "./components/dataSiswa";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DataSiswa />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
