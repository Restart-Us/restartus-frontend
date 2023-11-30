import FormSignUp from "@/components/FormSignUp";

export default function Index( { params } : any ) {
    return (
      <>
        <link href="https://getbootstrap.com/docs/5.0/dist/css/bootstrap.min.css" rel="stylesheet" crossOrigin="anonymous" />
        <link href="/assets/css/signup.css" rel="stylesheet" />
        <meta name="theme-color" content="black" />
        <script src="https://code.jquery.com/jquery-3.7.0.min.js"></script>
        <link href="https://kvlsrg.github.io/jquery-custom-select/dist/css/jquery.custom-select.css?v=c7dbdaef2018c30ecd3def36676dd2d5cf3f7a22" rel="stylesheet" crossOrigin="anonymous" /> 
	      <script src="https://kvlsrg.github.io/jquery-custom-select/dist/js/jquery.custom-select.js?v=c7dbdaef2018c30ecd3def36676dd2d5cf3f7a22"></script>
        <script src="https://raw.githubusercontent.com/RobertWHurst/KeyboardJS/master/dist/keyboard.min.js"></script>
	      <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery.mask/1.14.16/jquery.mask.min.js"></script>
        <script src="/assets/js/signup.js"></script>
        <main className="form-signin">
          <FormSignUp />
        </main>
      </>
    );
  }