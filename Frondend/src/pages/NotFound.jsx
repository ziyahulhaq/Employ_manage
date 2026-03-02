import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <h1 className="text-4xl font-bold text-slate-800">404</h1>
        <p className="mt-2 text-slate-500">Page not found</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-md bg-teal-600 px-4 py-2 text-white hover:bg-teal-700"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
