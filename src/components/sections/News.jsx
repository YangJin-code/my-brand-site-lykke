import React, { useRef, useTransition } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'
const news = [
  { type: 'press', img: '/images/areview-1.png' },
  { type: 'press', img: '/images/areview-2.png' },
  { type: 'press', img: '/images/areview-3.png' },
  { type: 'press', img: '/images/areview-4.png' },
  { type: 'press', img: '/images/areview-5.png' },
  { type: 'press', img: '/images/areview-1.png' },
  { type: 'press', img: '/images/areview-2.png' },
  { type: 'press', img: '/images/areview-3.png' },
]
const track = [...news, ...news]
const News = () => {
  const { t } = useTranslation()

  const { goNext, goPrev, getOffset, current } = useLoopSlider(track.length)
  const progress = ((current % news.length) + 1) / news.length * 100
  const startX = useRef(0)

  const onPointerDown = (e) => { startX.current = e.clientX }
  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current

    if (diff < -50) goNext();
    if (diff > 50) goPrev();


  }

  return (
    <section className='section news' id='news'>
      <div className="inner">
        <SectionTitle
          eyebrow="REVIEW"
          title={t('news.title')}
          linkText={t('news.link')}
          linkClass="sm"
        />
        <div className="viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <ul className="cards">
            {track.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px)))`,
                    transition: offset < -2 || offset > 7 ? 'none' : undefined,
                  }}

                  key={index}>
                  <img src={item.img} alt={item.type} />
                  <div className="overlay">
                    <h3>{t(`news.types.${item.type}`)}</h3>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="arrows">
          <button type="button" onClick={goPrev} aria-label={t('common.prev')}>←</button>
          <button type="button" onClick={goNext} aria-label={t('common.next')}>→</button>
        </div>
        <div className="progress">
          <span style={{ width: `${progress}%` }} />
        </div>


      </div>
    </section>
  )
}

export default News