$('select[name="nationality"]').customSelect({
});
$('select[name="job"]').customSelect({
});
$('#otp-input').mask("0 0 0 0 0 0", {placeholder: "_ _ _ _ _ _"});
/*
$("#show_hide_password a").on('click', function(event) {
    event.preventDefault();
    if($('#show_hide_password input').attr("type") == "text"){
        $('#show_hide_password input').attr('type', 'password');
        $('#show_hide_password i').html( "<img src='https://restartus.org/images/show.png' class='pass-icon'>" );
        //$('#show_hide_password i').removeClass( "fa-eye" );
    }else if($('#show_hide_password input').attr("type") == "password"){
        $('#show_hide_password input').attr('type', 'text');
        //$('#show_hide_password i').removeClass( "fa-eye-slash" );
        $('#show_hide_password i').html( "<img src='https://restartus.org/images/hide.png' class='pass-icon'>" );
    }
});
*/
function OTPInput()
{
    const inputs = document.querySelectorAll('#otp > *[id]');
	
    for (let i = 0; i < inputs.length; i++)
	{
        inputs[i].addEventListener('keydown', function(event)
		{
            if (event.key === "Backspace")
			{
                inputs[i].value = '';
                if (i !== 0) inputs[i - 1].focus();
            }
			else
			{
				//vazio
                if (i === inputs.length - 1 && inputs[i].value !== '')
				{
                    return true;
                }
				//números de 0-9 (teclado + numérico)
				else if ( (event.keyCode>47 && event.keyCode<58) || (event.keyCode>95 && event.keyCode<106) )
				{
                    inputs[i].value = event.key;
                    if (i !== inputs.length - 1) inputs[i + 1].focus();
                    event.preventDefault();
                }
				//letras a-z
				/*
				else if (event.keyCode > 64 && event.keyCode < 91)
				{
                    inputs[i].value = String.fromCharCode(event.keyCode);
                    if (i !== inputs.length - 1) inputs[i + 1].focus();
                    event.preventDefault();
                }
				*/
				else
				{
					inputs[i].value = '';
					event.preventDefault();
				}
            }
        });
    }
}
OTPInput();