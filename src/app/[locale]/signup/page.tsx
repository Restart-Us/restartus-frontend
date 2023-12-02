import FormSignUp from "@/components/FormSignUp";

export default function Index( { params } : any ) {
    return (
      <>
        <link href="https://getbootstrap.com/docs/5.0/dist/css/bootstrap.min.css" rel="stylesheet" crossOrigin="anonymous" />
        <link href="/assets/css/signup.css" rel="stylesheet" />
        <meta name="theme-color" content="black" />
        <title>RestartUS - Signup</title>
        <main className="form-signin">
          <FormSignUp />
        </main>
      </>
    );
  }