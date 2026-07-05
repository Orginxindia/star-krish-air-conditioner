const brandNames = [
  'VOLTAS', 'DAIKIN', 'LG', 'SAMSUNG', 'BLUE STAR', 'HITACHI', 'CARRIER',
  'PANASONIC', 'MITSUBISHI', 'WHIRLPOOL', 'GODREJ', 'LLOYD', 'HAIER', 'IFB', 'SHARP'
];

// Double it for a seamless marquee loop
const marqueeBrands = [...brandNames, ...brandNames];

function Brands() {
  return (
    <section className="brands" id="brands" style={{overflow:'hidden', background:'var(--bg-secondary)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'60px 0'}}>
      <div className="container">
        <div className="section-header reveal" style={{marginBottom:'40px'}}>
          <div className="section-label">Brands</div>
          <h2 className="section-title">Brands We Support</h2>
          <p className="section-desc">We service and support all major air conditioning brands with certified expertise.</p>
        </div>
      </div>
      <div className="brands-track">
        <div className="marquee-container" style={{padding:'10px 0'}}>
          <div className="marquee-track marquee-track-reverse">
            {marqueeBrands.map((name, i) => (
              <div className="marquee-item" key={i} style={{fontSize:'24px', fontWeight:'700', color:'var(--text-secondary)', opacity:0.6}}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Brands;
