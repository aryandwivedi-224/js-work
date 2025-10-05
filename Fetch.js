
fetch("https://official-joke-api.appspot.com/random_joke")
  .then(res => res.json())   // arrow function
  .then(data => console.log(data));