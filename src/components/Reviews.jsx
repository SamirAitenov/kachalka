const REVIEWS = [
  {
    name: 'Игорь',
    meta: '19 лет · тренируется 6 месяцев',
    rating: 5,
    text: 'Начинал вообще без понятия, что делать в зале. Фулбади из этого гайда дал первый реальный прогресс уже через пару месяцев.',
  },
  {
    name: 'Алина',
    meta: '23 года · тренируется 1.5 года',
    rating: 5,
    text: 'Пересобрала тренировки по сплиту отсюда — ушли боли в пояснице, которые появились из-за техники, на которую раньше не обращала внимания.',
  },
  {
    name: 'Данияр',
    meta: '21 год · тренируется 10 месяцев',
    rating: 4,
    text: 'Раздел про ошибки новичков — то, что нужно было прочитать в первый день, а не через полгода набитых шишек.',
  },
]

function getInitials(name) {
  return name.slice(0, 2).toUpperCase()
}

function Reviews() {
  return (
    <section id="reviews" className="reviews">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Отзывы</span>
          <h2 className="section-heading__title">Что говорят те, кто уже начал</h2>
        </div>

        <div className="reviews__grid">
          {REVIEWS.map((review) => (
            <article key={review.name} className="review-card">
              <div className="review-card__header">
                <div className="review-card__avatar">{getInitials(review.name)}</div>
                <div>
                  <p className="review-card__name">{review.name}</p>
                  <p className="review-card__meta">{review.meta}</p>
                </div>
              </div>
              <div className="review-card__stars" aria-label={`Оценка ${review.rating} из 5`}>
                {'★'.repeat(review.rating)}
                <span className="review-card__stars-empty">{'★'.repeat(5 - review.rating)}</span>
              </div>
              <p className="review-card__text">«{review.text}»</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
