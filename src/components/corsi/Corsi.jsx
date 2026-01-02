import React from 'react'
import SectionHeader from '../SectionHeader'
import './Corsi.css'
import { CorsiData } from '../../helpers/Data'
import Icorsi from './Icorsi'
import { FaStar,FaBookReader } from "react-icons/fa";
import { TbClockHour3 } from "react-icons/tb";

const Corsi = () => {
  return (
    <section id='corsi'>
        <div className="container">
         <SectionHeader 
         title="Rendere accessibili i corsi online" description="L'educazione è fondamentale per lo sviluppo personale, sociale ed economico, perché favorisce pensiero critico, opportunità lavorative, inclusione, cittadinanza attiva e capacità di affrontare le sfide del futuro con consapevolezza globale"/>
        <div className="corsi-container">
        
          {
            CorsiData.map((item,index) =>{
              return(
                <div className="icorsi" key={index}>
                  <img src={item.img} alt="" />
          
                    <span className='lezioni'><FaBookReader /> {item.lezioni} lezioni</span>
                 <div className="icorsi-container">
                   <div>
                     <h2>{item.title}</h2>
                     <span className='valutazione'><FaStar />
                            {item.valutazione}</span>
                   </div>
                  <p>
                    {item.description}
                  </p>
                  <h5 className='durata'>
                    <TbClockHour3 />
                     {item.durata}
                  </h5>
                  <span className='scount'>€{item.prezzo}.00 </span>
                  <span >Nuovo prezzo €{item.scount}.00</span>
                 </div>
                </div>
              )
            })
          }
        </div>
        </div>
    </section>
  )
}

export default Corsi
