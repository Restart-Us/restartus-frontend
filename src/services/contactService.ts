import { useLocale } from "next-intl";

const createContact = async (email: string, locale: string) => {


  const emailList = locale === "pt" ? 5 : 9;

  const requestOptions: RequestInit = {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      listIds: [emailList],
      emailBlacklisted: false,
      updateEnabled: true,
      attributes: { status: "STARTED" }
    }),

  };

  fetch("/api/email", requestOptions)
    .then(response => response.json())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));

}


export { createContact };
