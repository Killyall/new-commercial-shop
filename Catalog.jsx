import { useState } from "react";        
import ProductCard from "../components/ProductCard"; // путь к твоему компоненту

export default function Catalog() {
  // <-- объявляем состояние для модального окна
  const [selectedProduct, setSelectedProduct] = useState(null);

const products = [
  { 
    name: "Logitech G Pro X Superlight", 
    price: "12 990 ₽", 
    image: "https://www.dealtag.de/image/cache/wp/gp/Logitech/logitech-gprox-superlight-wireless-white-de-8-550x550w.webp ",
    description: "Лёгкая и точная мышь для профессионального киберспорта с сенсором HERO 25K."
  },
  { 
    name: "Razer Huntsman Mini", 
    price: "9 990 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA7ELF2DAjToH9Bt14pigEirz8dOoD8Cug8g&s",
    description: "Компактная 60% клавиатура с оптическими переключателями и RGB подсветкой."
  },
  { 
    name: "HyperX Cloud Alpha", 
    price: "8 490 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRw49497nCz6jZx5FieGXUqvzz2_TwhtBHrw&s",
    description: "Комфортная игровая гарнитура с двойными камерами для чистого звука."
  },
  { 
    name: "SteelSeries QcK+", 
    price: "2 990 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWuOCTwCXzMBpbDIUpBvIsJh18_ablzWY92w&s",
    description: "Большой тканевый коврик для точного контроля мыши."
  },
  { 
    name: "Corsair K70 RGB", 
    price: "11 500 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDQa1RVQWtq-r_yjRU64r-5fgJ9Umds1Rx7w&s",
    description: "Механическая клавиатура с алюминиевым корпусом и настраиваемой RGB подсветкой."
  },

  { 
    name: "Logitech G915 TKL", 
    price: "15 000 ₽", 
    image: "https://www.edigitech.de/media/image/19/e1/f6/ef05e1f1-7190-488e-a691-43fdb9675b4b.jpg",
    description: "Беспроводная механическая клавиатура TKL с низкопрофильными переключателями и RGB подсветкой."
  },
  { 
    name: "SteelSeries Arctis 7", 
    price: "10 490 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIxZ_XlIMkwJGpRotdkv6TOXbkFJH6qM3g1w&s",
    description: "Беспроводная гарнитура с цифровым объемным звуком и комфортной посадкой."
  },
  { 
    name: "HyperX Alloy FPS Pro", 
    price: "7 990 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRbJav09nbqYQP46lNcrLraaWBr7mQgmCAvw&s",
    description: "Компактная TKL клавиатура с красными механическими переключателями для FPS игр."
  },
  { 
    name: "Razer BlackWidow V3", 
    price: "9 990 ₽", 
    image: "https://www.myc-media.de/reviews/razer/blackwidow-v3/3.jpg",
    description: "Механическая клавиатура с Razer Green Switches и RGB подсветкой."
  },
  { 
    name: "Corsair MM300", 
    price: "2 490 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTlTTcP1mrIu6rdqFoSlsVr3Pt2_pV1MY4jg&s",
    description: "Большой коврик для мыши с тканевой поверхностью и резиновым основанием."
  },
  { 
    name: "Razer Kraken X", 
    price: "4 990 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTbFKztrIi97baauSkDK-hnZzizaO4Dp2Smw&s",
    description: "Лёгкая проводная гарнитура с объемным звуком и удобной посадкой."
  },
  { 
    name: "HyperX Cloud Stinger", 
    price: "4 500 ₽", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ8miX5Srf8B_BMDHMVw_BOKcjpoQF6XJXPA&s",
    description: "Лёгкая гарнитура с поворотными чашками и чистым звуком."
  },

];


  return (
    <div className="page">
      <h1 className="section-title">Каталог</h1>

      <div className="catalog-container">
        {products.map((item, i) => (
          <div key={i} className="catalog-item">
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <p>{item.price}</p>
            <button onClick={() => setSelectedProduct(item)}>Подробнее</button>
          </div>
        ))}
      </div>

      {/* Модальное окно */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ProductCard product={selectedProduct} close={() => setSelectedProduct(null)} />
          </div>
        </div>
      )}
    </div>
  );
}
