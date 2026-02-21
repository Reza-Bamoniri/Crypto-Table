

const cryptocurrencies = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    founder: "Satoshi Nakamoto",
    launchYear: 2009,
    consensus: "Proof of Work",
    maxSupply: 21000000,
    description: "اولین و بزرگ‌ترین ارز دیجیتال غیرمتمرکز که به عنوان طلای دیجیتال شناخته می‌شود."
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    founder: "Vitalik Buterin",
    launchYear: 2015,
    consensus: "Proof of Stake",
    maxSupply: null,
    description: "پلتفرم قراردادهای هوشمند که امکان ساخت برنامه‌های غیرمتمرکز (DApps) را فراهم می‌کند."
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    founder: "Changpeng Zhao",
    launchYear: 2017,
    consensus: "Proof of Staked Authority",
    maxSupply: 200000000,
    description: "توکن بومی صرافی بایننس که برای پرداخت کارمزد و استفاده در اکوسیستم بایننس کاربرد دارد."
  },
  {
    name: "Cardano",
    symbol: "ADA",
    founder: "Charles Hoskinson",
    launchYear: 2017,
    consensus: "Proof of Stake",
    maxSupply: 45000000000,
    description: "پلتفرم بلاکچینی مبتنی بر تحقیقات علمی با تمرکز بر امنیت و مقیاس‌پذیری."
  },
  {
    name: "Solana",
    symbol: "SOL",
    founder: "Anatoly Yakovenko",
    launchYear: 2020,
    consensus: "Proof of History + Proof of Stake",
    maxSupply: null,
    description: "بلاکچینی با سرعت بالا و کارمزد پایین که برای برنامه‌های غیرمتمرکز و NFT محبوب است."
  },
  {
    name: "Ripple",
    symbol: "XRP",
    founder: "Chris Larsen & Jed McCaleb",
    launchYear: 2012,
    consensus: "Ripple Protocol Consensus Algorithm",
    maxSupply: 100000000000,
    description: "پروژه‌ای با تمرکز بر انتقال سریع و کم‌هزینه پول بین بانک‌ها و مؤسسات مالی."
  }
];


const tbodyElem=document.getElementById("tableBody");

cryptocurrencies.forEach(function(item){
    
   const tr=document.createElement("tr");
   tr.setAttribute("class","row");
   tbodyElem.appendChild(tr);

   

   
   const tdName=document.createElement("td");
   tdName.setAttribute("class","head-name");
   tr.appendChild(tdName);

   const tdSymbol=document.createElement("td");
   tdSymbol.setAttribute("class","symbol");
   tr.appendChild(tdSymbol);

   const tdFounder=document.createElement("td");
   tdFounder.setAttribute("class","founder");
   tr.appendChild(tdFounder);

   const tdLaunchYear=document.createElement("td");
   tdLaunchYear.setAttribute("class","launchYear");
   tr.appendChild(tdLaunchYear);

   const tdConsensus=document.createElement("td");
   tdConsensus.setAttribute("class","consensus");
   tr.appendChild(tdConsensus);

   const tdMaxSupply=document.createElement("td");
   tdMaxSupply.setAttribute("class","maxSupply");
   tr.appendChild(tdMaxSupply);

   const tdDescription=document.createElement("td");
   tdDescription.setAttribute("class","description");
   tr.appendChild(tdDescription);
   



   tdName.innerHTML=item.name;
   tdSymbol.innerHTML=item.symbol;
   tdFounder.innerHTML=item.founder;
   tdLaunchYear.innerHTML=item.launchYear;
   tdConsensus.innerHTML=item.consensus;

   if(item.maxSupply===null){tdMaxSupply.innerHTML="infinity"}else{
tdMaxSupply.innerHTML=item.maxSupply;};

   tdDescription.innerHTML=item.description;






    
    
    
});