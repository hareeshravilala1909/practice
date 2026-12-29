import Header from './Header';
import Footer from './Footer';

function Home() {
  return (
    <div className="container-fluid">
      
      <div>
        <Header />
      </div>

      <div style={{ minHeight: '80vh' }}>
        <h1>Home</h1>
        <p>Welcome to the Home page!</p>
      </div>

      <div>
        <Footer />
      </div>

    </div>
  );
}

export default Home;