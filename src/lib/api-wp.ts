import axios from "axios";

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
  
// CRIAR INSTANCIA COM VALORES DE OPTIONS
const api = axios.create(options);

export async function checkEmailInWordPress(formData : any) {
    if(formData?.email != '') {
        try {
            const result = await api.post('/api/signup', formData );
            if(result?.data.length > 0)
                return result?.data?.msg;
        } catch (error) {
            console.error('Erro ao verificar e-mail | ERROR: ', error);
            return 'Erro ao verificar e-mail | ERROR: ' + error;
        }
    } else {
        return 'E-mail é obritatório';
    }
    return false;
};