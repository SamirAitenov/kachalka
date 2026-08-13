const PLATES = [
  { weight: '20', size: 100 },
  { weight: '15', size: 84 },
  { weight: '10', size: 66 },
  { weight: '5', size: 48 },
  { weight: '2.5', size: 34 },
]

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Гид по качалке — с нуля и без мифов</p>
          <h1 className="hero__title">
            ТВОЙ ПУТЬ В ЗАЛЕ
            <br />
            <span className="hero__title-accent">НАЧИНАЕТСЯ ЗДЕСЬ</span>
          </h1>
          <p className="hero__subtitle">
            Программы тренировок, разбор ошибок новичков и понятная база по питанию и спортпиту.
            Для тех, кто только зашёл в зал, и для тех, кто уже в теме.
          </p>
          <div className="hero__actions">
            <a href="#guide" className="btn btn--primary">
              Смотреть программы
            </a>
            <a href="#about" className="btn btn--ghost">
              О проекте
            </a>
          </div>
        </div>

        <div className="hero__plates" aria-hidden="true">
          <span className="hero__plates-caption">Загрузка грифа</span>
          <div className="hero__plates-rig">
            <div className="hero__bar-sleeve" />
            <div className="hero__plates-row">
              {PLATES.map((plate) => (
                <div
                  key={plate.weight}
                  className="hero__plate"
                  style={{ height: `${plate.size}px`, width: `${Math.max(plate.size * 0.16, 12)}px` }}
                >
                  <span className="hero__plate-label">{plate.weight}</span>
                </div>
              ))}
            </div>
            <div className="hero__bar-end" />
          </div>
          <span className="hero__plates-unit">KG × 2</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
