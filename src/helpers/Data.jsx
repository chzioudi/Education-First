import { CiMap } from "react-icons/ci";
import { SiSimpleanalytics } from "react-icons/si";
import { FaCreditCard } from "react-icons/fa6";
import im1 from '../../public/1.jpg';
import im2 from '../../public/2.jpg';
import im3 from '../../public/3.jpg';
import im4 from '../../public/4.jpg';
import im5 from '../../public/5.jpg';
import im6 from '../../public/6.jpg';
import im7 from '../../public/7.jpg';
import im8 from '../../public/8.jpg';
import im9 from '../../public/9.jpg';
import person1 from '../../public/person1.jpg'

import person2 from '../../public/person2.jpg'
import person3 from '../../public/person3.jpg'
export const dataCard =[
    {
        id:1,
        img:<CiMap />,
        title:'biblioteca di libri',
        description:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit ad quis, deleniti animi dolorem eos?',
        color:"#d32222ff",
        bgcolor:'#f5b39eff'
    },
    {
        id:2,
        img:<SiSimpleanalytics />,
        title:'analisi di mercato',
        description:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit ad quis, deleniti animi dolorem eos?',
        color:"#2dc071",
        bgcolor:'#b9eaa8'
    },{
        id:3,
        img:<FaCreditCard />,
        title:'+50 online corsi',
        description:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit ad quis, deleniti animi dolorem eos?',
        color:"#0380e7ff",
        bgcolor:'#8bc9f0ff'
    }
]

export const CorsiData=[
    {
        id:1,
        title:'Front-End Developer',
        img:im1,
        description:'Un front-end developer è uno sviluppatore che realizza l’interfaccia grafica e interattiva dei siti web, curando usabilità, design e esperienza utente tramite HTML, CSS e JavaScript',
        prezzo:25,
        scount:18,
        valutazione:4.5,
        lezioni:45,
        durata:'40 ore '
    },
     {
        id:2,
        title:'Back-End Developer',
        img:im9,
        description:'Un back-end developer si occupa della logica del server, dei database e delle API, gestendo dati, sicurezza e prestazioni che permettono al sito o all’applicazione di funzionare correttamente',
        prezzo:30,
        scount:22,
        valutazione:4.6,
        lezioni:77,
        durata:'32 ore e 40 min'
    },
     {
        id:3,
        title:'Graphic Designer',
        img:im8,
        description:'Un graphic designer progetta elementi visivi come loghi, immagini e layout, comunicando messaggi in modo efficace attraverso colori, tipografia e composizione grafica',
        prezzo:27,
        scount:24,
        valutazione:4.9,
        lezioni:88,
        durata:'14 ore e 30 min'
    },{
        id:4,
        title:'Mobile App Developer',
        img:im2,
        description:'Crea applicazioni per dispositivi mobili Android e iOS, curando prestazioni, interfaccia e funzionalità.',
        prezzo:25,
        scount:18,
        valutazione:4.9,
        lezioni:54,
        durata:'25 ore e 30 min'
    },
     {
        id:5,
        title:'Data Analyst',
        img:im3,
        description:'Analizza grandi quantità di dati per estrarre informazioni utili e supportare decisioni strategiche tramite strumenti statistici e software dedicat',
        prezzo:30,
        scount:22,
        valutazione:4.4,
        lezioni:90,
        durata:'15 ore '
    },
     {
        id:6,
        title:'Full Stack Developer',
        img:im5,
        description:'Sviluppatore capace di lavorare sia sul front-end che sul back-end, gestendo applicazioni complete e integrate',
        prezzo:30,
        scount:23,
        valutazione:4.9,
        lezioni:88,
        durata:'30 ore e 30 min'
    }
]

export const DataTetimonianze=[
    {
        id:1,
        nome:'Laura Bianchi',
        descriptioon:'Grazie a questi corsi ho acquisito competenze pratiche che mi hanno permesso di crescere professionalmente e affrontare nuove opportunità con maggiore sicurezza',
        img:person1,
        ruolo:'Front-End Developer',
        stars:'✮✮✮✮'

    },
     {
        id:1,
        nome:'Marco Rossi',
        descriptioon:'La formazione è stata chiara e ben strutturata, ideale per chi vuole imparare davvero e applicare subito ciò che studia',
        img:person2,
        ruolo:'Back-End Developer',stars:'✮✮✮✮✮'
    },
    {
        id:1,
        nome:'Sara Conti',
        descriptioon:'“Un’esperienza formativa completa che mi ha aiutata a sviluppare nuove competenze e a credere di più nelle mie capacità.',
        img:person3,
        ruolo:'Front-End Developer',
        stars:'✮✮✮✮✮'
    }
]