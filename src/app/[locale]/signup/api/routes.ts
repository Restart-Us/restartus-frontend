
// this a exemple for make post interceptor by log alert

export async function POST() {
  const res = await fetch('https://app.restartus.org/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: "Marcos", email: "marcos@gmail.com" }),
  })
 
  const data = await res.json()
 
  return Response.json(data)
}
