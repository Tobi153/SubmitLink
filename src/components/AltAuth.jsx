import { Link } from "react-router-dom";

export default function AltAuth({ auth }) {
  return auth === "login" ? (
    <div className="font-medium">
      <span>Don't have an account? </span>
      <Link
        to="/auth/signup"
        className="cursor-pointer text-imperial-blue hover:underline"
      >
        Sign up
      </Link>
    </div>
  ) : (
    <div className="font-medium">
      <span>Already have an account? </span>
      <Link
        to="/auth/login"
        className="cursor-pointer text-imperial-blue hover:underline"
      >
        Sign in
      </Link>
    </div>
  );
}
