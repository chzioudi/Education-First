import React, { useState } from 'react'
import './Reviews.css'
import SectionHeader from '../SectionHeader'
import { IoIosArrowDropright } from "react-icons/io";
import { IoIosArrowDropleft } from "react-icons/io";
import { DataTetimonianze } from '../../helpers/Data';
import { FaRegCommentDots } from "react-icons/fa";
import { IoMdCodeWorking } from "react-icons/io";

const Reviews = () => {
    const [cambia,setCambia]=useState(0)
     
       const length=DataTetimonianze.length;
    /* const buttonCambia=()=>{

    } */
  return (
    <section id="reviews">
     <div className="container">
        <SectionHeader 
                 title="Le voci di chi ha imparato con noi" description="Scopri le esperienze e le storie di chi ha trasformato la propria formazione in competenze reali e opportunità concrete."/>
          <div className="testi-container">
            
                  <div className="title">
                    
                <IoIosArrowDropleft className='arrow-center left'
                    onClick={()=>
                    cambia===0 ?
                    setCambia(length-1):
                    setCambia((prev)=>prev - 1)
                }
                />

                    <IoIosArrowDropright className='arrow-center right'
                    onClick={()=>{
                    cambia===length-1
                    ? setCambia(0) :
                    setCambia((prev)=>prev +1)
                }}
               />
                      <h4>{DataTetimonianze[cambia].nome}</h4>
                     <span><IoMdCodeWorking />
                            {DataTetimonianze[cambia].ruolo}</span>
                            
                    <FaRegCommentDots className='comment'/>
                     <p>
                    {DataTetimonianze[cambia].descriptioon}
                  </p>
                     <span className='star'>
                        {
                            DataTetimonianze[cambia].stars
                        }
                     </span>
                  </div>
                 <div className="img-test">
                    <div></div>
                    <div></div>
                     <img src={DataTetimonianze[cambia].img} alt="" />
                  
                
                 </div>
            </div>    
          </div>
           
    </section>
  )
}

export default Reviews
