const title = document.getElementById('title');
const jokes = document.getElementById('jokes');
const btn = document.getElementById('btn');

async function getJokes() {
    try {
        const joke = await fetch('https://v2.jokeapi.dev/joke/Any');
        const data = await joke.json();
        title.textContent = `JOKE #${data.id}`;
        jokes.innerHTML = `${data.setup} <br> — <br> <span class="delivery">${data.delivery}</span>`;
        } catch (error) {   
        jokes.textContent = `Error: ${error.message || "Something went wrong! Try again later."}`; 
    }
    
}

btn.addEventListener('click', getJokes);
getJokes();