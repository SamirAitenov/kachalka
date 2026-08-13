const BASICS = [
  {
    title: 'Белки',
    text: 'Материал для восстановления и роста мышц. Ориентир — примерно 1.6–2.2 г на кг веса тела в день.',
  },
  {
    title: 'Углеводы',
    text: 'Главный источник энергии для тренировок. Не стоит бояться — без них силовые показатели проседают.',
  },
  {
    title: 'Жиры',
    text: 'Нужны для гормонального фона. Убирать их в ноль ради «сушки» — плохая идея.',
  },
  {
    title: 'Калораж',
    text: 'Профицит — для набора массы, дефицит — для похудения, поддержание — для рекомпозиции.',
  },
]

const SUPPLEMENTS = [
  {
    title: 'Сывороточный протеин',
    text: 'Просто удобный источник белка, если не хватает из обычной еды. Не «химия» и не замена нормальному питанию.',
  },
  {
    title: 'Креатин моногидрат',
    text: 'Одна из немногих добавок с доказанной эффективностью для силы и объёма мышц. Стандартная доза — 3–5 г в день.',
  },
  {
    title: 'BCAA / EAA',
    text: 'Аминокислоты полезны, но при достаточном белке из еды особой погоды не делают.',
  },
  {
    title: 'Гейнер',
    text: 'Высококалорийная смесь для тех, кому сложно набрать вес через обычную еду.',
  },
  {
    title: 'Предтренники',
    text: 'В основном кофеин и стимуляторы. Дают энергию на тренировке, но не заменяют сон и питание.',
  },
]

function Nutrition() {
  return (
    <section id="nutrition" className="nutrition">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Питание и спортпит</span>
          <h2 className="section-heading__title">Топливо для результата</h2>
        </div>

        <h3 className="section-subheading">Основы питания</h3>
        <div className="nutrition__grid">
          {BASICS.map((item) => (
            <div key={item.title} className="nutrition-card">
              <h4 className="nutrition-card__title">{item.title}</h4>
              <p className="nutrition-card__text">{item.text}</p>
            </div>
          ))}
        </div>

        <h3 className="section-subheading">Спортивное питание</h3>
        <div className="nutrition__grid">
          {SUPPLEMENTS.map((item) => (
            <div key={item.title} className="nutrition-card">
              <h4 className="nutrition-card__title">{item.title}</h4>
              <p className="nutrition-card__text">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="nutrition__note">
          Спортпит — это добавка к рациону, а не его замена. Перед началом приёма, особенно при хронических
          заболеваниях, стоит проконсультироваться с врачом.
        </p>
      </div>
    </section>
  )
}

export default Nutrition
