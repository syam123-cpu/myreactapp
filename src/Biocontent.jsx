import { createContext } from "react";
export const BioContext = createContext();
//Step-1
import {BioContext} from './Biocontent'

export const BioProvider=({children})=>{
 const   name="Syam";
 const age=21;
// step-2
 return(
 <>
 <h1>we are in Bioprovider </h1>
 <BioContext.Provider value={{name,age}}>
    {children}
    
 </BioContext.Provider>
    </>
    )
}
export default BioProvider;