import axios from "axios";

// DEFINIR VALORES PARA A CONEXÃO
const options = {
    baseURL: 'https://restartus.org',
    timeout: 60000, // 10 minutos
    headers: {
        "Content-Type": "multipart/form-data",
        Accept: "*/*",
    },
};
  
// CRIAR INSTANCIA COM VALORES DE OPTIONS
const api = axios.create(options);

export async function checkEmailInWordPress(formData : any) {
    if(formData?.email != '') {
        try {
            const result = await api.post('/restartus-signup.php', formData );
            console.log(result);
            return result.data.msg;
        } catch (error) {
            console.error('Erro ao verificar e-mail | ERROR: ', error);
            return 'Erro ao verificar e-mail | ERROR: ' + error;
        }
    } else {
        return 'E-mail é obritatório';
    }
    return false;
};