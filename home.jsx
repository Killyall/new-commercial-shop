import { useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { name: "Мыши", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLW536mXwOOL7JZV0tzFvgBKOjnU7TOslnrw&s" },
    { name: "Клавиатуры", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIt2_iMZBsxjxBI4Aw3LCAaZoi1U--_UIPrg&s" },
    { name: "Гарнитуры", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1J-DkLbzsuMUiN54ledkokBXz1uoEZflJqA&s" },
    { name: "Коврики", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq6Oqy2uj0O0BMbWae_QQ8nzIOuxvzlW_VzQ&s" },
  ];

  const newProducts = [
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
  ];

  return (
    <div className="page">
      {/* Приветственный блок */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 className="section-title">Добро пожаловать в GameGear</h1>
        <p style={{ color: "#e5e5e5", fontSize: "16px", maxWidth: "700px", margin: "10px auto" }}>
          Ваш магазин игровой периферии. Легко выбирайте мыши, клавиатуры, гарнитуры и аксессуары для любого уровня гейминга.
        </p>
        <button
          onClick={() => window.location.href = "/catalog"} // переходим в каталог
          style={{
            background: "#00f0ff",
            color: "#0c0c0e",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "15px"
          }}
        >
          Перейти в каталог
        </button>
      </div>

      {/* Популярные категории */}
      <h2 style={{ color: "#00f0ff", marginBottom: "20px" }}>Популярные категории</h2>
      <div className="home-categories">
        {categories.map((cat, i) => (
          <div key={i} className="home-category">
            <img src={cat.image} alt={cat.name} />
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>

      {/* Мини-превью товаров */}
      <h2 style={{ color: "#00f0ff", margin: "40px 0 20px 0" }}>Новинки</h2>
      <div className="home-new-products">
        {newProducts.map((item, i) => (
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
