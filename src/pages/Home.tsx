import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { GridSection } from '../components/GridSection';
import { Footer } from '../components/Footer';
import { ImageModal } from '../components/ImageModal';
import '../index.css';

const menuImages = [
  { id: 1, image: '/images/0,383x766+0+0/12031639/Menu1.jpg', title: 'Menú 1' },
  { id: 2, image: '/images/0,377x754+0+0/12031661/Menu2.jpg', title: 'Menú 2' },
  { id: 3, image: '/images/0,386x773+0+0/12031702/Menu3.jpg', title: 'Menú 3' },
];

function Home() {
  const [selectedImage, setSelectedImage] = useState<{ id: number; image: string; title: string } | null>(null);

  return (
    <div className="app-container">
      {/* Background glow effects */}
      <div className="glow-effect glow-red"></div>
      <div className="glow-effect glow-dark"></div>

      <Navbar />
      
      <Hero />

      <GridSection 
        id="menu" 
        title="Nuestro" 
        titleAccent="Menú" 
        subtitle="Explora nuestra gran variedad de platillos japoneses con un toque local." 
        images={menuImages} 
        theme="dark" 
        onImageClick={setSelectedImage} 
        cardClassName="menu-card" 
      />

      <Footer />
      
      <ImageModal 
        image={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
}

export default Home;
