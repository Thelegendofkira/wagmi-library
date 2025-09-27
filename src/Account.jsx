import { useConnect,useDisconnect,useEnsName,useEnsAvatar, useAccount, useBalance } from "wagmi";
export default function Account(){
    const {address} =useAccount();
    const {disconnect}=useDisconnect();
    const {data,isLoading}=useBalance({address});
    if(isLoading){
        return(<>isLoaing....</>)
    }
    return(
        <div>
      {address}
      <br />
      {data?.formatted}
      <br />
      <button onClick={() => disconnect()}>Disconnect</button>
    </div>
        
    )
}