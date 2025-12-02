import Component from './Component';
import './App.css'
import Batsman from './Batsman';

function App() {

  function handleClick(){
    alert('I am clicked');
  }

  const handleClick3 = () => {
    alert('akaakka');
  }

  function add5(num){
    alert(num+5)

  }

  return (
    <>

      <h1>Vite + React</h1>

      <Component></Component>

      <Batsman></Batsman>



      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
        alert('Click 2')
      }}>Click me2</button>

      <button onClick={handleClick3}>HI</button>
      <button onClick={() => alert('Click 4')}>Hello</button>

      <button onClick={() => add5(7)}>Add</button>
    
    </>
  )
}

export default App
