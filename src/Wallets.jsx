import { useConnect } from "wagmi";

function Wallets(){
const {connectors,connect}=useConnect()
return(<>
{connectors.map((connector)=>(<button onClick={()=>{connect({connector})}}>{connector.name}</button>))}
</>)
}
export default Wallets;