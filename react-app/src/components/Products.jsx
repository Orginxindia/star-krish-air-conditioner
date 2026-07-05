const products = [
  { img: '/images/product_split_ac.png', alt: 'Split Air Conditioner', title: 'Split Air Conditioner', desc: 'Wall-mounted split ACs for bedrooms, living rooms, and offices with efficient cooling performance.' },
  { img: '/images/product_window_ac.png', alt: 'Window Air Conditioner', title: 'Window Air Conditioner', desc: 'Compact window ACs ideal for single rooms with easy installation and low maintenance.' },
  { img: '/images/product_tower_ac.png', alt: 'Floor Standing AC', title: 'Floor Standing AC', desc: 'Powerful floor-standing units for large halls, showrooms, and commercial spaces.' },
  { img: '/images/product_cassette_ac.png', alt: 'Cassette AC', title: 'Cassette AC', desc: 'Ceiling-concealed cassette ACs for uniform air distribution in commercial environments.' },
  { img: '/images/product_split_ac.png', alt: 'Inverter AC', title: 'Inverter AC', desc: 'Energy-saving inverter technology ACs that adjust compressor speed for optimal efficiency.' },
  { img: '/images/product_split_ac.png', alt: 'Residential Air Conditioner', title: 'Residential Air Conditioner', desc: 'Complete home cooling solutions tailored to your living space and comfort requirements.' },
  { img: '/images/product_tower_ac.png', alt: 'Commercial Air Conditioner', title: 'Commercial Air Conditioner', desc: 'High-capacity systems for offices, hospitals, hotels, malls, and industrial applications.' },
];

function Products() {
  return (
    <section className="products theme-dark" id="products">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Products</div>
          <h2 className="section-title">Products We Handle</h2>
          <p className="section-desc">We supply, install, and service a wide range of air conditioning systems for every need.</p>
        </div>
        <div className="products-grid">
          {products.map((product, i) => (
            <div className="product-card reveal" key={i}>
              <div className="product-image">
                <img src={product.img} alt={product.alt} loading="lazy" />
                <div className="product-image-overlay"></div>
              </div>
              <div className="product-content">
                <h3>{product.title}</h3>
                <p>{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
