import SubmitLinkLogo from "../../assets/SubmitLink-logo.png";
import AltAuth from "../../components/AltAuth";
import Button from "../../components/button";
import InputGroup from "../../components/InputGroup";
export default function LecturerLogin() {
  return (
    <div className="w-[90%] mx-auto mt-10 flex ">
      <div className="container">
        <img
          src={SubmitLinkLogo}
          alt="SubmitLink Logo"
          className="w-32  mb-7 "
        />
        <h1>Welcome Back</h1>
        <p>
          Sign in to your SubmitLink account to manage courses and assignments.
        </p>

        <form className="mt-5 flex flex-col gap-6 mb-4">
          <InputGroup
            label="Email"
            type="email"
            placeholder="Enter your email"
          />
          <InputGroup
            label="Password"
            type="password"
            placeholder="Enter your password"
          />
          <Button text="Login" className="w-full mt-5" />
        </form>

        <AltAuth auth="login" />
      </div>
    </div>
  );
}
