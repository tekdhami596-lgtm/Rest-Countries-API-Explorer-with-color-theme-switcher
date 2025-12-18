const countriesContainer = document.querySelector(".Countries-container");
fetch(
  "https://restcountries.com/v3.1/all?fields=name,population,capital,languages,borders,flags,region"
)
  .then((res) => res.json())
  .then((data) => {
    data.forEach((country) => {
      console.log(country);
      const countrycard = document.createElement("a");
      countrycard.classList.add("country-card");
      countrycard.href = `/country.html?name=${encodeURIComponent(country.name.common)}`
      countrycard.innerHTML = `
    <img src="${country.flags.svg}" alt="flag" />
    <div class="card-text">
    <h3 class="card-title">${country.name.common}</h3>
    <p><b>Population: </b>${country.population.toLocaleString("en-IN")}</p>
    <p><b>Region: </b>${country.region}</p>
    <p><b>Capital: </b>${country.capital?.[0]}</p>
    </div>
`;
      countriesContainer.append(countrycard);
    });
  });
