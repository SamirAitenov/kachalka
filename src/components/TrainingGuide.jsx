const STEPS = [
  {
    title: 'Определи цель',
    text: 'Масса, сила, похудение или просто форма — от цели зависит и программа, и питание.',
  },
  {
    title: 'Выбери программу',
    text: 'Подбери схему тренировок под свой уровень, график и количество дней в зале.',
  },
  {
    title: 'Отработай технику',
    text: 'Сначала правильное движение, потом вес. Технику лучше сверить с тренером или видео.',
  },
  {
    title: 'Веди дневник',
    text: 'Записывай рабочие веса и повторения — иначе прогресс сложно отследить и спланировать.',
  },
  {
    title: 'Дай себе время',
    text: 'Заметный результат — это месяцы стабильных тренировок, а не пара недель.',
  },
]

const PROGRAMS = [
  {
    tag: 'Для новичков',
    title: 'Фулбади',
    freq: '2–3 раза в неделю',
    desc: 'На каждой тренировке прорабатывается всё тело через базовые многосуставные упражнения. Быстрый рост силы и техники на старте.',
  },
  {
    tag: 'Универсально',
    title: 'Верх-низ',
    freq: '4 раза в неделю',
    desc: 'Тренировки чередуются: один день — верх тела, другой — низ. Баланс между объёмом нагрузки и восстановлением.',
  },
  {
    tag: 'Для продвинутых',
    title: 'Сплит',
    freq: '4–6 раз в неделю',
    desc: 'Каждая тренировка — одна-две группы мышц. Максимальный объём и прицельная проработка, но нужен стабильный график.',
  },
]

const MISTAKES = [
  {
    title: 'Гонка за весом',
    text: 'Большой вес с кривой техникой — прямой путь к травме, а не к росту мышц.',
  },
  {
    title: 'Тренировки без плана',
    text: 'Случайные упражнения без программы — медленный и непредсказуемый прогресс.',
  },
  {
    title: 'Игнор ног',
    text: '«Верх» без «низа» — не только эстетика, но и упущенный силовой отклик всего тела.',
  },
  {
    title: 'Нет прогрессии нагрузки',
    text: 'Одни и те же веса месяцами — организму просто не с чем прогрессировать.',
  },
  {
    title: 'Чужая программа без адаптации',
    text: 'Схема профи из интернета редко подходит новичку с нулевой базой.',
  },
  {
    title: 'Пренебрежение восстановлением',
    text: 'Мышцы растут не в зале, а во время сна и отдыха между тренировками.',
  },
]

function TrainingGuide() {
  return (
    <section id="guide" className="guide">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Главное</span>
          <h2 className="section-heading__title">С чего начать и как не облажаться</h2>
        </div>

        <div className="guide__steps">
          {STEPS.map((step, index) => (
            <div key={step.title} className="guide__step">
              <span className="guide__step-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="guide__step-body">
                <h3 className="guide__step-title">{step.title}</h3>
                <p className="guide__step-text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="section-subheading">Программы тренировок</h3>
        <div className="guide__programs">
          {PROGRAMS.map((program) => (
            <article key={program.title} className="program-card">
              <span className="program-card__tag">{program.tag}</span>
              <h4 className="program-card__title">{program.title}</h4>
              <p className="program-card__desc">{program.desc}</p>
              <span className="program-card__freq">{program.freq}</span>
            </article>
          ))}
        </div>

        <h3 className="section-subheading">Главные ошибки новичков</h3>
        <div className="guide__mistakes">
          {MISTAKES.map((mistake) => (
            <div key={mistake.title} className="mistake-card">
              <h4 className="mistake-card__title">
                <span className="mistake-card__mark">×</span>
                {mistake.title}
              </h4>
              <p className="mistake-card__text">{mistake.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrainingGuide
