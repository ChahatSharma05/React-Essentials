import Examples from './components/Examples.jsx';
import Header from './components/Header.jsx';
import CoreConceps from './components/CoreConcept.jsx';


function App() {


  return (
    <>
      {<Header />}
      <main>
        {<CoreConceps />}
        {<Examples />}
      </main>
  </>
  );
}

export default App;
