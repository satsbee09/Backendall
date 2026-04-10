import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send('Server is ready');
});
 app.get('/api/jokes',(req,res)=>{
    const jokes = [
  {
    id: 1,
    title: "Dark Mode",
    joke: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 2,
    title: "Cache Problem",
    joke: "Why did the developer go broke? Because he used up all his cache."
  },
  {
    id: 3,
    title: "Java vs C#",
    joke: "Why do Java developers wear glasses? Because they don’t C#."
  },
  {
    id: 4,
    title: "Cold Computer",
    joke: "Why was the computer cold? It forgot to close its Windows."
  },
  {
    id: 5,
    title: "Timeout",
    joke: "Why did the function return early? Because it had a timeout."
  },
  {
    id: 6,
    title: "Nature Bugs",
    joke: "Why do programmers hate nature? Too many bugs."
  },
  {
    id: 7,
    title: "Favorite Place",
    joke: "What is a programmer’s favorite hangout place? Foo Bar."
  },
  {
    id: 8,
    title: "Array Breakup",
    joke: "Why did the array break up? It had too many elements."
  },
  {
    id: 9,
    title: "Coffee Love",
    joke: "Why do coders love coffee? Because it helps them stay grounded (Java 😄)."
  },
  {
    id: 10,
    title: "Bug to Feature",
    joke: "Why did the bug go to school? To become a feature."
  },
  {
    id: 11,
    title: "Shower Loop",
    joke: "Why did the developer get stuck in the shower? Because the instructions said: lather, rinse, repeat."
  },
  {
    id: 12,
    title: "Null Feelings",
    joke: "Why was the JavaScript developer sad? Because he didn’t know how to null his feelings."
  },
  {
    id: 13,
    title: "Outside Issue",
    joke: "Why don’t programmers like to go outside? The sunlight causes too many reflections."
  },
  {
    id: 14,
    title: "No Raise",
    joke: "Why did the coder quit his job? Because he didn’t get arrays (a raise 😄)."
  },
  {
    id: 15,
    title: "Commitment",
    joke: "Why was the Git repository always calm? Because it had good commit-ment."
  }
];
res.json(jokes);
 })


 const port=process.env.PORT||4000;
 

 app.listen(port,()=>{
    console.log(`Server at http://localhost:${port}`);
 });
