import FormSignUp from "@/components/FormSignUp";
import "bootstrap/dist/css/bootstrap.min.css";
import './../../signup.css'
export default function Index() {
  return (
    <>


      <meta name="theme-color" content="black" />
      <title>RestartUS - Signup</title>
      <meta name="robots" content="noindex" />
      <main className="form-signin">
        <FormSignUp />
      </main>
    </>
  );
}