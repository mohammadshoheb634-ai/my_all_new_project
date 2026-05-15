import Batsman from '../Batsman';
import Counter from '../counter';
import './App.css';

function App() {

  function handleClick() {
    alert('I am clicked');
  }

  const handleClick3 = () => {
    alert('click 3');
  };

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h1>hello israt</h1>
      <Batsman />
      <Counter />

      <button onClick={handleClick}>click me</button>

      <button onClick={function () {
        alert('click to');
      }}>
        click me
      </button>

      <button onClick={handleClick3}>click me 3</button>

      <button onClick={() => handleAdd5(100)}>
        add 5
      </button>
    </>
  );
}

export default App;