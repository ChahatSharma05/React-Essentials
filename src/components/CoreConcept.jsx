import {CORE_CONCEPTS} from '../data.js';

function CoreConcept(props){
  return (
    <li>
      <img src={props.image} alt= {props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </li>
  )
}

export default function CoreConceps(){
    return (
           <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {/* {<CoreConcept title="Components" description="This is very important part React" image={ComponentImg}/>}
            {<CoreConcept title = {CORE_CONCEPTS[2].title} description={CORE_CONCEPTS[2].description} image={CORE_CONCEPTS[2].image}/>} */}
            {CORE_CONCEPTS.map((conceptItem) => (
              <CoreConcept key={conceptItem.title} {...conceptItem} />
            ))}
          </ul>
        </section>
    )
}