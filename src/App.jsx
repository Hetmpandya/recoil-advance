import { RecoilRoot, useRecoilValue } from "recoil";
import { networkAtom } from "./atom";



function App() {

  return(
    <>
    <RecoilRoot>  
        <div>hi there</div>
        <MainApp />
    </RecoilRoot>
    </>
  )
}

function MainApp() {
  const network = useRecoilValue(networkAtom)

  return(
    <>
      <button>network ({network})</button>
    </>
  )
}

export default App
