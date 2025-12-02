const TOKEN = "your_github_token";

fetch("https://api.github.com/users/kamranahmedse/events", {
  headers: {
    Authorization: `token ${TOKEN}`,
  },
})
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    if (data.length === 0) {
      console.error("No events found");
    } else if (data.status >= 400) {
      console.error(`Error ${data.status}:`, data.message);
    } else {
      for (let i = 0; i < data.length; i++) {
        const date = new Date(data[i].created_at).toLocaleString("uk-UA", {
          dateStyle: "short",
          timeStyle: "short",
        });
        console.log(
          `${date.padEnd(20)} ${data[i].type.padEnd(20)}  ${data[
            i
          ].repo.name.padEnd(40)}`
        );
      }
    }
  });
