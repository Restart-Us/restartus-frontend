export function rangeDays(): string[] {
  return Array.from({ length: 31 }, (_, index) => String(index + 1).padStart(2, '0'));
}
export function rangeYears(): number[] {
  const year = new Date().getFullYear();
  return Array.from({ length: 74 }, (_, index) => year - 15 - index);
}
export function months() {
  return [
    { number: '01', name: 'Janeiro' },
    { number: '02', name: 'Fevereiro' },
    { number: '03', name: 'Março' },
    { number: '04', name: 'Abril' },
    { number: '05', name: 'Maio' },
    { number: '06', name: 'Junho' },
    { number: '07', name: 'Julho' },
    { number: '08', name: 'Agosto' },
    { number: '09', name: 'Setembro' },
    { number: '10', name: 'Outubro' },
    { number: '11', name: 'Novembro' },
    { number: '12', name: 'Dezembro' }
  ];
}
export function mapOptions(options: string[]) {
  return options.map((option: string) => {
    return { value: option, label: option };
  });
}
export function countries() {
  const options = [
    "Brasil", "Portugal", "Angola", "Antígua e Barbuda", "Argentina", "Bahamas", "Barbados", "Belize", "Bolívia", "Chile", "Colômbia", "Costa Rica", "Cuba", "Dominica", "Equador", "El Salvador", "Granada", "Guatemala", "Guiana", "Guiana Francesa", "Haiti", "Honduras", "Jamaica", "México", "Nicarágua", "Panamá", "Paraguai", "Peru", "Porto Rico", "República Dominicana", "São Cristóvão e Nevis", "São Vicente e Granadinas", "Santa Lúcia", "Suriname", "Trinidad e Tobago", "Uruguai", "Venezuela", "Alemanha", "Áustria", "Bélgica", "Croácia", "Dinamarca", "Eslováquia", "Eslovênia", "Espanha", "França", "Grécia", "Hungria", "Irlanda", "Itália", "Noruega", "Países Baixos", "Polônia", "Reino Unido", "Inglaterra", "País de Gales", "Escócia", "Romênia", "Rússia", "Sérvio", "Suécia", "Suíça", "Turquia", "Ucrânia", "Estados Unidos", "Canadá", "Guiné-Bissau", "Moçambique", "África do Sul", "Zimbabue", "Argélia", "Comores", "Egito", "Líbia", "Marrocos", "Gana", "Quênia", "Ruanda", "Uganda", "Botsuana", "Costa do Marfim", "Camarões", "Nigéria", "Somália", "Austrália", "Nova Zelândia", "Afeganistão", "Arábia Saudita", "Armênia", "Armeno", "China", "Coréia do Norte", "Coréia do Sul", "Índia", "Indonésia", "Iraque", "Irã", "Israel", "Japão", "Malásia", "Nepal", "Omã", "Paquistão", "Palestina", "Qatar", "Síria", "Sri Lanka", "Tailândia", "Timor-Leste", "Emirados Árabes Unidos", "Vietnã", "Iêmen"
  ];
  return mapOptions(options);
}
export function nationalities() {
  const options = [
    "Brasileiro", "Português", "Angolano", "Antiguano", "Argentino", "Bahamense", "Barbadiano, barbadense", "Belizenho", "Boliviano", "Chileno", "Colombiano", "Costarriquenho", "Cubano", "Dominicano", "Equatoriano", "Salvadorenho", "Granadino", "Guatemalteco", "Guianês", "Guianense", "Haitiano", "Hondurenho", "Jamaicano", "Mexicano", "Nicaraguense", "Panamenho", "Paraguaio", "Peruano", "Portorriquenho", "Dominicana", "São-cristovense", "São-vicentino", "Santa-lucense", "Surinamês", "Trindadense", "Uruguaio", "Venezuelano", "Alemão", "Austríaco", "Belga", "Croata", "Dinamarquês", "Eslovaco", "Esloveno", "Espanhol", "Francês", "Grego", "Húngaro", "Irlandês", "Italiano", "Noruego", "Holandês", "Polonês", "Britânico", "Inglês", "Galês", "Escocês", "Romeno", "Russo", "Sérvio", "Sueco", "Suíço", "Turco", "Ucraniano", "Americano", "Canadense", "Guineense", "Moçambicano", "Sul-africano", "Zimbabuense", "Argélia", "Comorense", "Egípcio", "Líbio", "Marroquino", "Ganés", "Queniano", "Ruandês", "Ugandense", "Bechuano", "Marfinense", "Camaronense", "Nigeriano", "Somali", "Australiano", "Neozelandês", "Afegão", "Saudita", "Armeno", "Bangladesh", "Chinês", "Norte-coreano, coreano", "Sul-coreano, coreano", "Indiano", "Indonésio", "Iraquiano", "Iraniano", "Israelita", "Japonês", "Malaio", "Nepalês", "Omanense", "Paquistanês", "Palestino", "Qatarense", "Sírio", "Cingalês", "Tailandês", "Timorense, maubere", "Árabe, emiratense", "Vietnamita", "Iemenita"
  ];
  return mapOptions(options);
}
export function jobs() {
  const options = [
    "Empregado", "Desempregado", "Estudante", "Trabalhador-estudante", "Reformado"
  ];
  return mapOptions(options);
}
export function extractRedirectValue(url: string) {
  const urlSearchParams = new URLSearchParams(url.split('?')[1]);
  return urlSearchParams.get("redirect");
}
export const loadScript = (file: string) => {
  const script = document.createElement('script')
  script.src = '/assets/js/' + file
  script.async = true
  script.defer = true
  document.body.append(script)
};

export function formatObjectToString(obj: any) {
  const jsonString = JSON.stringify(obj, null, 2); // Converte o objeto para uma string JSON formatada
  const escapedString = jsonString.replace(/\\/g, '\\\\').replace(/"/g, '\\"'); // Escapa as barras e as aspas duplas

  const finalString = `"${escapedString.split('\n').join('\n')}"`; // Adiciona os caracteres de escape para as quebras de linha

  return finalString;
}

export function OTPInput() {
  const inputs = document.querySelectorAll<HTMLElement>('#otp > *[id]');

  for (let i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener('keydown', function (event: KeyboardEvent) {
      if (event.key === "Backspace") {
        inputs[i].textContent = '';
        if (i !== 0) (inputs[i - 1] as HTMLInputElement).focus();
      } else {
        // vazio
        if (i === inputs.length - 1 && inputs[i].textContent !== '') {
          return true;
        }
        // números de 0-9 (teclado + numérico)
        else if (
          (event.keyCode > 47 && event.keyCode < 58) ||
          (event.keyCode > 95 && event.keyCode < 106)
        ) {
          inputs[i].textContent = event.key;
          if (i !== inputs.length - 1)
            (inputs[i + 1] as HTMLInputElement).focus();
          event.preventDefault();
        } else {
          inputs[i].textContent = '';
          event.preventDefault();
        }
      }
    });
  }
}


export const handleLoginFlow = (append: string = "") => {
  (document.getElementById('login-modal') as HTMLDialogElement)?.showModal()
  const login = location.href + append;

  history.replaceState(null, document.title, login);
  history.pushState(null, document.title, login);
  history.pushState(null, document.title, login);

}