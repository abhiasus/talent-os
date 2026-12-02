import img from "../../assets/images";

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero-img" src={img.banner} alt="College" />
      <div className="hero-text">
        <p className="welcome">Welcome back, Dinesh Kumar!</p>
        <h1>
          Manage Your Institute<br />
          Smarter with <span className="blue">Talent</span><span className="orange">OS</span>
        </h1>
        <p className="tagline">Track progress, manage operations and empower your institution.</p>
      </div>
    </section>
  );
}