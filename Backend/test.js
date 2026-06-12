async function test() {
  try {
    const res = await fetch('http://localhost:5000/api/tickets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        customerName: "Test Name",
        customerEmail: "test@test.com",
        subject: "Test Subject",
        description: "Test Desc"
      })
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

test();
