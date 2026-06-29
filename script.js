function math() {
  const num = Math.floor(Math.random() * 20);
  console.log(num);
  return num;
}
async function getRepos(language) {
  const response = await fetch(
    `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc&per_page=20`,
  );

  const data = await response.json();
  const result = data.items[math()];
  console.log(result);
  document.getElementById("card-title").innerHTML = result.name;
  document.getElementById("card-text").innerHTML = result.description;
  document.getElementById("card-stars").innerHTML = result.stargazers_count;
  document.getElementById("card-forks").innerHTML = result.forks_count;
  document.getElementById("card-issues").innerHTML = result.open_issues_count;
  document.querySelector(".card-link").href = result.html_url;
  document.querySelector(".card-link").target = "_blank";
}
const submit = document.getElementById("submit");
document
  .getElementById("language")
  .addEventListener("change", function (event) {
    getRepos(event.target.value);
  });
