import React, { useState } from 'react'
import './Business.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
const businesses = [
  // { en: 'Materials', img: '/images/biz-1.png' },
  // { en: 'Components', img: '/images/biz-2.png' },
  // { en: 'General Trading', img: '/images/biz-3.png' },
  // { en: 'Sports Fashion', img: '/images/biz-4.png' },
  // { en: 'Chemical', img: '/images/biz-5.png' },
  { en: 'Small Furniture', img: '/images/abiz-1.png' },
  { en: 'Sofa', img: '/images/abiz-2.png' },
  { en: 'Join System', img: '/images/abiz-3.png' },
  { en: 'Small Furniture', img: '/images/abiz-4.png' },
  { en: 'Desk / Table', img: '/images/abiz-5.png' },
]

const Business = () => {
  const { t } = useTranslation()
  const texts = t('business.items', { returnObjects: true })
  const [activeIndex,setActiveIndex]=useState(1)
  return (
    <section className='section gray business' id='business'>
      <div className="inner">

        <SectionTitle
          // eyebrow="BUSINESS"
          eyebrow="SHOP"
          title={t('business.title')}
          linkText={t('business.link')}
          linkClass='sm'
        />
        <ul className="cards">
          {businesses.map((item, index) => (
            <li 
            className={index==activeIndex? 'active':''}
            onMouseEnter={()=>setActiveIndex(index)}
            key={item.en}>
              <img src={item.img} alt={item.en} />
              <div className="text">
                <p>{item.en}</p>
                <h3>{texts[index].name}</h3>
                <p className="desc">
                  {texts[index].desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business