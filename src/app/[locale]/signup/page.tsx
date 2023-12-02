import FormSignUp from "@/components/FormSignUp";

export default function Index( { params } : any ) {
    return (
      <>
        <link href="https://getbootstrap.com/docs/5.0/dist/css/bootstrap.min.css" rel="stylesheet" crossOrigin="anonymous" />
        <link href="/assets/css/signup.css" rel="stylesheet" />
        <meta name="theme-color" content="black" />
        <script src="https://code.jquery.com/jquery-3.7.0.min.js"></script>
       	<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery.mask/1.14.16/jquery.mask.min.js"></script>
        <main className="form-signin">
          <FormSignUp />
        </main>
      </>
    );
  }