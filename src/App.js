import './App.css';
import Body from './components/Body';
import { Provider } from 'react-redux'
import appStore from './config/store/store';

function App() {
  return (
    <div>
      <Provider store={appStore}>
        <Body />
      </Provider>
    </div>
  );
}

export default App;
