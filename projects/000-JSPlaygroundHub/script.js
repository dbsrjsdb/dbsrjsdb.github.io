const applications = [
  {
    name: "StringToQR",
    description: "Convert text into a downloadable QR code in your browser.",
    url: "TBD",
  },
];

const appGrid = document.querySelector("#app-grid");
const appCount = document.querySelector("#app-count");

appCount.textContent = `${applications.length} ${applications.length === 1 ? "application" : "applications"}`;

for (const application of applications) {
  const card = document.createElement("article");
  card.className = "app-card";

  const title = document.createElement("h3");
  title.textContent = application.name;

  const description = document.createElement("p");
  description.textContent = application.description;

  card.append(title, description);

  if (application.url === "TBD") {
    const unavailable = document.createElement("span");
    unavailable.className = "unavailable";
    unavailable.textContent = "Link coming soon";
    card.append(unavailable);
  } else {
    const link = document.createElement("a");
    link.href = application.url;
    link.textContent = "Open application →";
    card.append(link);
  }

  appGrid.append(card);
}
