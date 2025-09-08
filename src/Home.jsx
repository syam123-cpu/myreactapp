import {BioContext} from './Biocontent'
import react,{useContext} from 'react';
// step-3
export const Home = () => {
  const { name, age } = useContext(BioContext);
  return (
  
  <>
  <h1>Iam from Home</h1>
  <h3>My name is {name} and age is{age}</h3>
  </>
  )
}
export default Home;