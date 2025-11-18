import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import Counter from './Counter';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>TP JSX et Composition</h1>
      <div className="section-container">
        <JSXDemo />
      </div>
      <div className="section-container">
        <h2 className="section-title">Higher-Order Component (HOC)</h2>
        <ButtonWithLogging label="Cliquer ici" />
      </div>
      <div className="section-container">
        <h2 className="section-title">Render Props Pattern</h2>
        <DataLoader
          render={(data) => (
            <ul>
              {data.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          )}
        />
      </div>
      <div className="section-container">
        <h2 className="section-title">Composant avec État</h2>
        <Counter />
      </div>
    </div>
  );
}

export default App;
