
import { useState } from "react";
import "./App.css";

const pets = [
  {
    id: 1,
    name: "Bruno",
    type: "Dog",
    breed: "Golden Retriever",
    age: "2 Years",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600"
  },
  {
    id: 2,
    name: "Kitty",
    type: "Cat",
    breed: "Persian",
    age: "1 Year",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600"
  },
  {
    id: 3,
    name: "Max",
    type: "Dog",
    breed: "Labrador",
    age: "3 Years",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600"
  },
  {
    id: 4,
    name: "Bella",
    type: "Cat",
    breed: "Siamese",
    age: "8 Months",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600"
  }
];

function App() {
  const [selectedPet, setSelectedPet] = useState(null);

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2>🐾 Pet Paradise</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#pets">Available Pets</a>
          <a href="#about">About Us</a>
        </div>

        <a href="#pets" className="nav-btn">
          Adopt Now
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">ADOPT LOVE, SAVE LIVES ❤️</span>

          <h1>
            Find Your <span>Forever</span> Friend
          </h1>

          <p>
            Every pet deserves a loving home.
            Find your perfect companion and
            give them a lifetime of happiness.
          </p>

          <a href="#pets" className="primary-btn">
            Explore Pets →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800"
            alt="Cute dog"
          />
        </div>
      </section>

      {/* Pets Section */}
      <section className="pets-section" id="pets">

        <div className="section-heading">
          <span>MEET YOUR NEW FRIEND</span>
          <h1>Pets Available for Adoption</h1>
          <p>These adorable friends are waiting for you!</p>
        </div>

        <div className="pet-container">
          {pets.map((pet) => (
            <div className="pet-card" key={pet.id}>

              <img src={pet.image} alt={pet.name} />

              <div className="pet-info">
                <h2>{pet.name}</h2>

                <p>{pet.breed}</p>

                <div className="pet-details">
                  <span>🐾 {pet.type}</span>
                  <span>🎂 {pet.age}</span>
                </div>

                <p>Gender: {pet.gender}</p>

                <button
                  onClick={() => setSelectedPet(pet)}
                >
                  Adopt Me ❤️
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Adoption Form */}
      {selectedPet && (
        <div className="modal">
          <div className="modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedPet(null)}
            >
              ×
            </button>

            <h2>Adopt {selectedPet.name} 🐾</h2>

            <p>
              Thank you for choosing to give
              {` ${selectedPet.name} `}a loving home!
            </p>

            <form onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your application has been received.");
              setSelectedPet(null);
            }}>
              <input placeholder="Your Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" required />
              <textarea placeholder="Why do you want to adopt?" required />

              <button type="submit">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* About Section */}
      <section className="about" id="about">
        <h1>Why Adopt a Pet?</h1>

        <p>
          Adoption is more than bringing an animal home.
          It is about giving an innocent life a second chance.
          Join us in making the world a happier place.
        </p>

        <h2>❤️ Adopt Don't Shop ❤️</h2>
      </section>

      {/* Footer */}
      <footer>
        <h2>🐾 Pet Paradise</h2>
        <p>Connecting loving families with adorable pets.</p>
        <p>© 2026 Pet Paradise. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
