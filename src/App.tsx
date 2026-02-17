import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './Layout';
import Dashboard from './Dashboard';
import Request from './Request';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="request" element={<Request />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;