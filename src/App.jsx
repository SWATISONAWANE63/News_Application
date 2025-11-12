

// import { useState } from "react";
// import Navbar from "./components/Navbar"
// import NewsBoard from "./components/NewsBoard";
// const App = () => {
//   const [category,setCategory]=useState("general");
//   return <div>
//    <Navbar setcategory={setCategory}/>
//    <NewsBoard category={category}/>
//   </div>;
// }


// export default App;

import { useState } from "react";
import Navbar from "./components/Navbar"
import NewsBoard from "./components/NewsBoard";

const App = () => {
  const [category, setCategory] = useState("general");

  return (
    <div>
      <Navbar setCategory={setCategory} />   {/* ✅ Correct Prop */}
      <NewsBoard category={category} />
    </div>
  );
};

export default App;
