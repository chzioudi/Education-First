import React from 'react'
import './Home.css'
import { dataCard } from '../../helpers/Data'
const Home = () => {
  return (
    <section id='home' className='home'>
       <div className="container">
        <div className="home-header">
          <span>Education First </span>
          <h1>migliori opportunità di apprendimento</h1>
           <p>
            sappiamo come si comporteranno gli oggetti di grandi dimensioni, ma le cose su piccola scala semplicemente non si comportano in questo modo.
           </p>
           <div className='account'>
           <a href="#" className="login">Richiedi un preventivo ora</a>
           <a href="#" className="btn-join">saperne di più</a>
           <p></p>
           </div>
        </div>
        <div className="card-container">
          {
            dataCard.map((item,index) =>{
              return(
                  <div className="card" key={index}>
                   <div className="img-card" style={{backgroundColor:item.bgcolor, color:item.color}}>
                    {item.img}
                   </div>
                    <h3 style={{color:item.color}}>{item.title}</h3>
                   <span className="righa"></span>
                    <p>{item.description}</p>
                  </div>
              )
            })
          }
        </div>
       </div>
    </section >
  )
}

export default Home
