export default function Hero() {
  return (
    <header className="main1">
      <div className="m1box">
        <h1>Find nearby Restaurants, hotels or Attractions</h1>
        <p>Explore top-rated attractions and more!</p>

        <form>
          <div>
            <input placeholder="Search" />
            <label>Find nearby Restaurants or Attractions</label>
          </div>
          <div>
            <input placeholder="Near" />
            <label>Zip code or address</label>
          </div>
          <input type="button" value="SEARCH" />
        </form>
      </div>
    </header>
  );
}
