
async function fetchJoke() {
  const jokeElem = document.getElementById('joke');
  jokeElem.textContent = 'Loading joke...';
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    jokeElem.textContent = `${data.setup} ${data.punchline}`;
  } catch (error) {
    jokeElem.textContent = 'Failed to fetch joke. Try again!';
  }
}

document.getElementById('new-joke').addEventListener('click', fetchJoke);
document.addEventListener('DOMContentLoaded', fetchJoke);
