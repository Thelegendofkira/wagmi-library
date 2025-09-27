import { useSendTransaction } from "wagmi"
import { parseEther } from "viem"

export default function Transaction(){
    const { data: hash, sendTransaction } = useSendTransaction()
    async function sendTx(){
        const to=document.getElementById("to").value;
        const val=document.getElementById("value").value;
        sendTransaction({to,value:parseEther(val)})
    }
return(<div>
    <input id="to" placeholder="To Address"/>
    <input id="value" placeholder="value" />
    <button onClick={sendTx}>Send</button>
</div>
)
}