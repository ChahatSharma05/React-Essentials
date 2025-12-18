import { EXAMPLES } from '../data.js';
import { useState } from 'react';
import TabButton from '../TabButton.jsx';
import Section from './Section.jsx';
import Tabs from './Tabs.jsx';
export default function Examples() {
  const [ClickButton, setClickButton] = useState('components');
  function newClick(buttonName) {
    setClickButton(buttonName);
    console.log(buttonName);
  }

  let tabContent = null;

  { !ClickButton && <p>Please click a button</p> }
  if (ClickButton) {

    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[ClickButton].title}</h3>
        <p>{EXAMPLES[ClickButton].description}</p>
        <pre>
          <code>
            {EXAMPLES[ClickButton].code}
          </code>
        </pre>
      </div>
    )
  }
  return (
    <Section id="examples">
      
        <Tabs  buttonContainer="div"
        button={<>
          <TabButton isSelected={ClickButton === 'components'} onClickIt={() => newClick('components')}>components</TabButton>
          <TabButton isSelected={ClickButton === 'jsx'} onClickIt={() => newClick('jsx')}>jsx</TabButton>
          <TabButton isSelected={ClickButton === 'props'} onClickIt={() => newClick('props')}>props</TabButton>
          <TabButton isSelected={ClickButton === 'state'} onClickIt={() => newClick('state')}>state</TabButton>
        </>}>{tabContent}</Tabs>

      

    </Section>
  )
}




{/* Methd 1 click if condition with ternary operator
          {!ClickButton?"Please click a button":
          <div id="tab-content">
          <h3>{EXAMPLES[ClickButton].title}</h3>
          <p>{EXAMPLES[ClickButton].description}</p>
          <pre>
            <code>
              {EXAMPLES[ClickButton].code}
            </code>
          </pre>
         </div>} */}


{/* Method 2 click if condition with && operator
          {!ClickButton && <p>Please click a button</p>}
          {ClickButton && 
          <div id="tab-content">
          <h3>{EXAMPLES[ClickButton].title}</h3>
          <p>{EXAMPLES[ClickButton].description}</p>
          <pre>
            <code>
              {EXAMPLES[ClickButton].code}
            </code>
          </pre>
         </div>} */}