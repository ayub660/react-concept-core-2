import Counter from './counter';
import Batsman from './batsman';
import './App.css'

function App() {

  function handleClick(){
    alert('i am clicked.')
  }

  // arrow function clicked
  const handleClick3 = () => {
    alert('clicked 3')
  }
  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }
  

  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>



      {/* <button onClick="handleClick()">Click me </button> */}
      <button onClick={handleClick}>Click me </button>
      <button onClick={function handleClick(){
        alert('clicked 2')
      }}>Click me </button>
      <button onClick={handleClick3}>Click me3</button>
      <button onClick={() => alert('click 4')}> Click me 4</button>
      <button onClick={() => handleAdd5(10)}>Click add 5 </button>
      
    </>
  )
}

export default App
