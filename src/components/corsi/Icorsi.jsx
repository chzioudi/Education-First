import React from 'react'

const Icorsi = (id,title,description,img,prezzo,scount,valutazione) => {
  return (
    <div className='Icorsi'>
       <img src={img} alt="" />
       <h3>{title}</h3>
       <div className="valutazione">{valutazione}</div>
       <p>{description}</p>
       <span>€{prezzo}</span>
       <span>€{scount}</span>
    </div>
  )
}

export default Icorsi
