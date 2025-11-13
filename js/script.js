console.log("script.js loaded");

let endpoint = "https://api.giphy.com/v1/gifs/search?api_key=xib9BZUSq6ULCKlSA6NxostzPTMSwRYV&q=what&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips";

function getwhatgif() {
    fetch("")
    .then(response => response.json())  // Covert the response
    .then(data => { 
        const gif = data.gifs[0]; 
        const output = document.getElementById("gif-output"); 
        output.textContent = gif; 
    })
    .catch(error => { 
        console.error("Error fetching what gif:", error); 
    });
}