const POINTS = [
  {
    title: 'Для новичков',
    text: 'Пошаговый разбор — с чего начать, как выбрать программу и не наделать типичных ошибок в первые месяцы.',
  },
  {
    title: 'Для тех, кто в теме',
    text: 'Более продвинутые схемы тренировок и нюансы питания для тех, кто хочет прогрессировать осознанно.',
  },
  {
    title: 'Без воды',
    text: 'Только рабочие принципы: никаких чудо-методик и обещаний результата за неделю.',
  },
]

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">О проекте</span>
          <h2 className="section-heading__title">Зачем этот сайт</h2>
        </div>

        <p className="about__lead">
          Этот проект — гид для тех, кто только заходит в зал или хочет разложить по полочкам то, что уже
          знает. Здесь собраны рабочие программы тренировок для новичков и продвинутых, разбор типичных
          ошибок первого года и понятная база по питанию и спортпиту.
        </p>

        <div className="about__grid">
          {POINTS.map((point) => (
            <div key={point.title} className="about__card">
              <h3 className="about__card-title">{point.title}</h3>
              <p className="about__card-text">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
