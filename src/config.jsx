import { createConfig,http } from "wagmi"
import { mainnet,base,optimism } from "wagmi/chains"
import { injected } from "wagmi"
import { metaMask} from "wagmi/connectors"

 const config=createConfig({
    chains:[mainnet,base],
    connectors:[injected(),metaMask()],
    transports:{
        [mainnet.id]:http(),
        [base.id]: http(),
    }
})

export default config;