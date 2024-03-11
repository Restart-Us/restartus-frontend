import { useLocale } from "next-intl";

const createContact = async (email: string, locale: string) => {

  const apiKey = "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";

  const emailList = locale === "pt" ? 5 : 9

  const requestOptions = {
    method: 'POST',
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      listIds: [emailList],
      emailBlacklisted: false,
      updateEnabled: true,
      attributes: { status: "STARTED" }
    })
  };

  try {
    const response = await fetch("https://api.brevo.com/v3/contacts", requestOptions);
    const result = await response.text();
    return result;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export { createContact };
