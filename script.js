const url =
  "https://api.rawg.io/api/games?key=015509442f734e8b9d48869b76760b31";

const container = document.getElementById("container");
const loadingSpinner = document.getElementById("loading");

async function getData(url) {
  const res = await fetch(url);
  return await res.json();
}

const renderCards = async () => {
  try {
    // Show loading spinner
    loadingSpinner.classList.remove("hidden");
    
    const { results } = await getData(url);
    console.log(results)
    results.map((e) => {
      let card = document.createElement("div");
      // card.classList.add("card");
      card.innerHTML = `
            <div class="card">
                <div class="img" style="background-image: url(${e.background_image});"></div>
                <div class="card-content">
                    <div>
                        <h2>${e.name}</h2>
                        <p class="rating">⭐ ${e.rating}/5</p>
                    </div>
                    <div class="btn-container"><button class="btn">Play Now</button></div>
                </div>
            </div>
        `;
      container.append(card);
    });
    
    // Hide loading spinner
    setTimeout(()=>{
        loadingSpinner.classList.add("hidden");
    },1000)
  } catch (error) {
    console.error("Error fetching data:", error);
    loadingSpinner.innerHTML = '<p>Error loading games. Please try again.</p>';
  }
};
renderCards();