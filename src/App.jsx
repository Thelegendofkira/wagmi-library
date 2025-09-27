import { useState, useEffect } from "react";
import "./App.css";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { http, createConfig, WagmiProvider, useConnect, useAccount } from "wagmi";
import Wallets from "./Wallets";
import config from "./config";
import Account from "./Account";
import Transaction from "./Transaction";
function ConnectedWallet(){
  const {isConnected}=useAccount();
  if(isConnected){
    return <Account/>
  }
  else {return <Wallets/>}
}
const queryClient=new QueryClient();

export default function App() {
  return (<>
  <WagmiProvider config={config}>
    <QueryClientProvider client={queryClient}>
      <ConnectedWallet/>
      <Transaction></Transaction>
    </QueryClientProvider>
  </WagmiProvider>
  </>
  );
}


