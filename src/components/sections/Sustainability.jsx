import React, { useEffect, useState ,useRef} from 'react'
import './Sustainability.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'
import useInView from '../../hooks/useInView.js'
const slides = [
  { img: '/images/asustain-1.png' },
  { img: '/images/asustain-2.png' },
  { img: '/images/asustain-3.png' },
  { img: '/images/asustain-4.png' },
  { img: '/images/asustain-5.png' },
  { img: '/images/asustain-6.png' },
]

const track = [...slides, ...slides]

const SLIDE_W = 675
const DELAY = 4000




const Sustainability = () => {
  const { current, setCurrent, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })
  const startX = useRef(0)      
  const [sliderRef, inView] = useInView(0.4)
  useEffect(() => {
    if (!isPlaying || !inView) return // 아직 안 왔으면 타이머를 만들지 않음
    const timer = setInterval(goPrev, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, inView, current])

  const goTo = (index) => {
    const other = index + slides.length
    const near = Math.abs(getOffset(index, current)) <= Math.abs(getOffset(other, current)) ? index : other

    setCurrent(near)
  }
  const onPointerDown = (e) => { startX.current = e.clientX }
  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current

    if (diff < -50) goNext();
    if (diff > 50) goPrev();


  }


  return (
    <section className='section sustain' id="sustain">
      <div className="inner">

        <SectionTitle
          eyebrow="SPECIAL OFFER"
          title={t('sustain.title', { returnObjects: true })}
        />
        <div className="slider" ref={sliderRef}  onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w)), ${isCenter ? '0px' : 'var(--slide-y)'})`,
                    transition: Math.abs(offset) > 2 ? 'none' : undefined,
                  }}

                >
                  <img src={slide.img} alt={title} draggable={false}/>
                  <a href="#" className='label' draggable={false}>
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className='nav-wrap'>

          <button
            type='button'
            className='nav prev'
            onClick={goPrev}
            aria-label={t('common.prev')}
          >←</button>
          <button
            type='button'
            onClick={goNext}
            className='nav next'
            aria-label={t('common.next')}
          >→</button>
          <div className="pagination">
            {slides.map((_, index) => (
              <button key={index}
                className={index === current % slides.length ? 'dot active' : 'dot'}
                type='button'
                onClick={() => goTo(index)}
                aria-label={t('sustain.goTo', { num: index + 1 })}
              />
            ))}
            <button type='button ' className='pause'
              aria-label={isPlaying ? t('common.pause') : t('common.play')}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '❚❚' : '▶'}

            </button>
          </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Sustainability