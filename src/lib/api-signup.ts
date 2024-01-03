import axios from "axios";
import { extractRedirectValue, formatObjectToString } from "@/lib/utils";

// DEFINIR VALORES PARA A CONEXÃO
const options = {
    //baseURL: 'https://restartus.org',
    timeout: 60000, // 1 minuto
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

    const { 
        email,
        first_name, 
        last_name, 
        birth_day, 
        birth_month, 
        birth_year 
    } = formData

    try {

        const result = await api.post('/api/signup', formData);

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
    } finally {

        const formDataLog = 
        {
            email,
            first_name, 
            last_name, 
            birth_day, 
            birth_month, 
            birth_year
        }

        if(formData?.step < 2) {
            api.post('/api/log', formDataLog)
        }
        if(formData?.step === 2) {
            fetchToLogger(formDataLog);
        }   
    }
};

export async function fetchToLogger( formData : any ) {
    let myHeaders = new Headers();
    myHeaders.append("Authorization", "Bearer dop_v1_ebd361a39886d86e284eb9891d78ffcd8cb99966c160a7ae98f70938a887c6fd");

    let rawData = JSON.stringify(formData, null, 2)

    const requestOptions : RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: rawData,
        redirect: 'follow'
    };

    fetch("/api/logger", requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}
