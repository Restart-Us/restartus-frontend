
const createContact = async (email: string) => {
    const apiKey = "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";
  
    const requestOptions = {
      method: 'POST',
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        listIds: [5],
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
  