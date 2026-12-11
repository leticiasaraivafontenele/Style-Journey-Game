import ToastContainer from './components/ToastContainer';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <div className="app">
      <AppRoutes />
      <ToastContainer />
    </div>
  );
}
