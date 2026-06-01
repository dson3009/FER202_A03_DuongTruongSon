import 'bootstrap/dist/css/bootstrap.min.css';

import pizza1 from './assets/Images/pizza1.jpg';
import pizza2 from './assets/Images/pizza2.jpg';
import pizza3 from './assets/Images/pizza3.jpg';
import pizza4 from './assets/Images/pizza4.jpg';
import pizza5 from './assets/Images/pizza5.jpg';
import menu1 from './assets/Images/menu1.jpg';
import menu2 from './assets/Images/menu2.jpg';
import menu3 from './assets/Images/menu3.jpg';
import menu4 from './assets/Images/menu4.jpg';

const menuItems = [
  { img: menu1, name: 'Margherita Pizza', price: '$24.00', oldPrice: '$40.00', badge: 'SALE', badgeColor: 'danger' },
  { img: menu2, name: 'Mushroom Pizza',   price: '$25.00', oldPrice: null,     badge: null,   badgeColor: null },
  { img: menu3, name: 'Hawaiian Pizza',   price: '$30.00', oldPrice: null,     badge: 'NEW',  badgeColor: 'warning' },
  { img: menu4, name: 'Pesto Pizza',      price: '$50.00', oldPrice: '$100.00',badge: 'SALE', badgeColor: 'danger' },
];

const slides = [
  { img: pizza1, title: 'Neapolitan Pizza',  desc: 'If you are looking for a traditional Italian pizza, the Neapolitan is the best option!' },
  { img: pizza2, title: 'Margherita Pizza',  desc: 'A timeless classic with fresh tomato, mozzarella and basil.' },
  { img: pizza3, title: 'Pepperoni Pizza',   desc: 'Loaded with spicy pepperoni and melted cheese on every bite.' },
  { img: pizza4, title: 'BBQ Chicken Pizza', desc: 'Smoky BBQ sauce, grilled chicken and caramelized onions.' },
  { img: pizza5, title: 'Veggie Pizza',      desc: 'Fresh garden vegetables on a crispy golden crust.' },
];

function App() {
  return (
    <div style={{ backgroundColor: '#1a1a1a', minHeight: '100vh', color: '#fff' }}>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#111' }}>
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#">Pizza House</a>
          <div className="navbar-nav me-auto ms-4">
            <a className="nav-link active" href="#">Home</a>
            <a className="nav-link" href="#">About Us</a>
            <a className="nav-link" href="#">Contact</a>
          </div>
          <div className="d-flex">
            <input className="form-control me-2" type="search" placeholder="Search" />
            <button className="btn btn-danger">🔍</button>
          </div>
        </div>
      </nav>

      {/* CAROUSEL */}
      <div id="pizzaCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {slides.map((s, i) => (
            <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={i}>
              <img src={s.img} className="d-block w-100" alt={s.title}
                style={{ height: '420px', objectFit: 'cover', filter: 'brightness(0.6)' }} />
              <div className="carousel-caption">
                <h2>{s.title}</h2>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#pizzaCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" />
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#pizzaCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      {/* OUR MENU */}
      <div className="container my-5">
        <h2 className="mb-4" style={{ color: '#fff' }}>Our Menu</h2>
        <div className="row g-4">
          {menuItems.map((item, i) => (
            <div className="col-md-3" key={i}>
              <div className="card h-100 text-dark position-relative">
                {item.badge && (
                  <span className={`badge bg-${item.badgeColor} position-absolute top-0 start-0 m-2`}>
                    {item.badge}
                  </span>
                )}
                <img src={item.img} className="card-img-top" alt={item.name}
                  style={{ height: '180px', objectFit: 'cover' }} />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title">{item.name}</h6>
                  <div className="mb-2">
                    {item.oldPrice && <span className="text-decoration-line-through text-muted me-2">{item.oldPrice}</span>}
                    <span className="text-danger fw-bold">{item.price}</span>
                  </div>
                  <button className="btn btn-dark btn-sm mt-auto w-100">Buy</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOOK YOUR TABLE */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Book Your Table</h2>
        <div className="row g-3">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Your Name *" />
          </div>
          <div className="col-md-4">
            <input type="email" className="form-control" placeholder="Your Email *" />
          </div>
          <div className="col-md-4">
            <select className="form-select">
              <option>Select a Service</option>
              <option>Dine In</option>
              <option>Take Away</option>
              <option>Delivery</option>
            </select>
          </div>
          <div className="col-12">
            <textarea className="form-control" rows="4" placeholder="Please write your comment" />
          </div>
          <div className="col-12">
            <button className="btn btn-warning px-4">Send Message</button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;