async function send(event) {
  event.preventDefault();

  const text = document.getElementById("inputText").value;

  const response = await fetch("https://YOUR_RENDER_URL/api/gpt", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  const data = await response.json();

  document.getElementById("result").innerText = data.result;
}