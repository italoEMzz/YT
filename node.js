fetch("https://n8nitalo-n8n.8iw79h.easypanel.host/webhook/youthtest", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    user: "italo",
    xp: 250
  })
});