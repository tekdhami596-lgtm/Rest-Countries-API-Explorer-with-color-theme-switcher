const params = new URLSearchParams(window.location.search);
const countryName = params.get("name");

console.log(countryName);

fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`).then((res)=>res.json())
.then((data)=>{
  console.log(data[0])
})