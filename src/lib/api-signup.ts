import axios from "axios";
import { extractRedirectValue } from "@/lib/utils";

// DEFINIR VALORES PARA A CONEXÃO
const options = {
    //baseURL: 'https://restartus.org',
    timeout: 60000, // 10 minutos
    headers: {
        "Content-Type": "multipart/form-data",
        Accept: "*/*",
        Authorization: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3MDE0NDY2NTMsImV4cCI6MzE4NDU4OTA1MywiYXVkIjoicmVzdGFydHVzLm9yZyIsInN1YiI6InJlc3RhcnR1cy5vcmciLCJhcHAiOiJyZXN0YXJ0dXMub3JnIn0.oJ0vgZGdpt6LviSqq9kvqaiH0o950Vk6zTVTwnN5OII'
    },
};
  
const api = axios.create(options);

export async function checkEmail(formData : any) {
    if(formData?.email != '') {
        try {
            return await sendData(formData);
        } catch (error) {
            console.error('Erro ao verificar e-mail | ERROR: ', error);
            return 'Erro ao verificar e-mail | ERROR: ' + error;
        }
    } else {
        return 'E-mail é obritatório';
    }
};
export async function sendData(formData : any) {
    try {

        const result = await api.post('/api/signup', formData).then((response)=>{
            
            if(formData?.step < 2) {
                console.log({ message: formData })

                api.post('/api/log', formData).then((response)=>{ 
                    if (response.status === 200)
                        console.log('Signup log PHP: ', { message: formData });
                })

                if (response.status === 200) 
                    console.log('Signup log: ', { message: formData?.email });
                else 
                    console.error('Erro Signup: ', { message: formData?.email });
            }   
            return response

        });

        console.log('Result: ', result);

        const redirectValue = extractRedirectValue(window.location.href);
        if (redirectValue) {
            location.href = `/${redirectValue}`;
            return false;
        } else {
            if(result.data.redirect_url) {
              location.href = result?.data?.redirect_url;
              return false;
            } else {
                if(result.data.msg)
                    return result?.data?.msg;
                else 
                    return false;
            }
        }
    } catch (error) {
        console.error('Erro ao enviar dados | ERROR: ', error);
        return 'Erro ao enviar dados | ERROR: ' + error;
    }
};
