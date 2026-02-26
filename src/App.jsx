import {JAVA_RESULTS,PYTHON_RESULTS,HTML_RESULTS,ENGLISH_RESULTS} from "./data.js";
import Header from "./components/Header";
import Scores from "./components/Scores";

function App() {
  return (
    <>
      <Header/>
      <main>
        <Scores courseName="java" courseResults={JAVA_RESULTS}></Scores>
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS}></Scores>
        <Scores courseName="HTML" courseResults={HTML_RESULTS}></Scores>
        <Scores courseName="Eng" courseResults={ENGLISH_RESULTS}></Scores>
      </main>
  
    </>
  );
}

export default App;
