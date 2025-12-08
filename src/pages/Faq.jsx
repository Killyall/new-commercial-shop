import { useState } from "react";

const faqData = [
  {
    q: "Какая гарантия на игровую периферию?",
    a: "12 месяцев официальной гарантии на все товары.",
  },
  {
    q: "Есть ли доставка в другие города?",
    a: "Да, доставка по всей России транспортными компаниями.",
  },
  {
    q: "Можно оформить рассрочку?",
    a: "Да, частичная предоплата или оплата в два этапа.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  const toggle = (idx) => {
    setOpen(open === idx ? null : idx);
  };

  return (
    <div className="page">
      <h1>FAQ</h1>

      {faqData.map((item, idx) => (
        <div key={idx} className="faq-item">
          <button className="faq-question" onClick={() => toggle(idx)}>
            {item.q}
          </button>

          <div className={`faq-answer ${open === idx ? "active" : ""}`}>
            <p style={{ padding: "10px 0" }}>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
