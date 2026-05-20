import SubmitLinkLogo from "../../assets/SubmitLink-logo.png";
import Button from "../../components/button";
import InputGroup from "../../components/InputGroup";
import AltAuth from "../../components/AltAuth";
export default function LecturerSignUp() {
  return (
    <div className="w-[90%] mx-auto mt-10">
      <img src={SubmitLinkLogo} alt="SubmitLink Logo" className="w-32  mb-7" />
      <h1>Create An Account</h1>
      <p>
        Set up your lecturer account to create courses, manage assignments, and
        collect student submissions securely.
      </p>

      <form className="mt-5 flex flex-col gap-6 mb-4">
        <InputGroup
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
        />
        <InputGroup label="Email" type="email" placeholder="Enter your email" />
        <InputGroup
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
        <InputGroup
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
        />
        <Button text="Sign Up" className="w-full mt-5" />
      </form>
      <AltAuth auth="signup" />
    </div>
  );
}
