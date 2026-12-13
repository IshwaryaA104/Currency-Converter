const currencies = {
 USD:['US Dollar','🇺🇸'], EUR:['Euro','🇪🇺'], GBP:['British Pound','🇬🇧'], INR:['Indian Rupee','🇮🇳'],
 AUD:['Australian Dollar','🇦🇺'], CAD:['Canadian Dollar','🇨🇦'], SGD:['Singapore Dollar','🇸🇬'],
 JPY:['Japanese Yen','🇯🇵'], CNY:['Chinese Yuan','🇨🇳'], AED:['UAE Dirham','🇦🇪'],
 CHF:['Swiss Franc','🇨🇭'], NZD:['New Zealand Dollar','🇳🇿'], MYR:['Malaysian Ringgit','🇲🇾'],
 THB:['Thai Baht','🇹🇭'], KRW:['South Korean Won','🇰🇷'], HKD:['Hong Kong Dollar','🇭🇰'],
 SAR:['Saudi Riyal','🇸🇦'], QAR:['Qatari Riyal','🇶🇦'], BDT:['Bangladeshi Taka','🇧🇩'],
 PKR:['Pakistani Rupee','🇵🇰'], LKR:['Sri Lankan Rupee','🇱🇰'], NPR:['Nepalese Rupee','🇳🇵'],
 IDR:['Indonesian Rupiah','🇮🇩'], PHP:['Philippine Peso','🇵🇭'], ZAR:['South African Rand','🇿🇦'],
 SEK:['Swedish Krona','🇸🇪'], NOK:['Norwegian Krone','🇳🇴'], DKK:['Danish Krone','🇩🇰'],
 MXN:['Mexican Peso','🇲🇽'], BRL:['Brazilian Real','🇧🇷']
};
const fromSelect=document.getElementById('from-currency');
const toSelect=document.getElementById('to-currency');
const amountInput=document.getElementById('amount');
const result=document.getElementById('result');
const statusText=document.getElementById('status');
const rateText=document.getElementById('rate-text');
let currentRates=null, currentBase='', lastUpdated='';

function fillSelects(){
 for(const [code,info] of Object.entries(currencies)){
  for(const select of [fromSelect,toSelect]){
   const option=document.createElement('option'); option.value=code; option.textContent=`${code} — ${info[0]}`; select.appendChild(option);
  }
 }
 fromSelect.value='USD'; toSelect.value='INR';
}
function updateFlags(){
 document.getElementById('from-flag').textContent=currencies[fromSelect.value][1];
 document.getElementById('to-flag').textContent=currencies[toSelect.value][1];
}
function formatNumber(value, code){
 try{return new Intl.NumberFormat('en-US',{style:'currency',currency:code,maximumFractionDigits:2}).format(value)}
 catch{return `${value.toFixed(2)} ${code}`}
}
async function getRates(base){
 const cacheKey=`ratewise-${base}`;
 const cached=localStorage.getItem(cacheKey);
 if(cached){
  try{const parsed=JSON.parse(cached); if(Date.now()-parsed.savedAt<12*60*60*1000) return parsed.data;}catch{}
 }
 const response=await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`);
 if(!response.ok) throw new Error('The exchange-rate service is unavailable. Please try again.');
 const data=await response.json();
 if(data.result!=='success'||!data.rates) throw new Error('Could not find rates for this currency.');
 localStorage.setItem(cacheKey,JSON.stringify({savedAt:Date.now(),data}));
 return data;
}
async function convert(){
 const amount=Number(amountInput.value), from=fromSelect.value, to=toSelect.value;
 updateFlags();
 if(!Number.isFinite(amount)||amount<=0){result.textContent='—';statusText.textContent='Enter an amount greater than zero.';statusText.className='status error';return;}
 statusText.textContent='Getting the latest available exchange rate…';statusText.className='status';
 document.getElementById('convert').disabled=true;
 try{
  if(!currentRates||currentBase!==from){currentRates=await getRates(from);currentBase=from;}
  const rate=currentRates.rates[to];
  if(typeof rate!=='number') throw new Error('This currency pair is not currently supported.');
  const converted=amount*rate;
  result.textContent=formatNumber(converted,to);
  rateText.textContent=`1 ${from} = ${rate.toFixed(6)} ${to}`;
  const updated=currentRates.time_last_update_utc||'latest available update';
  statusText.textContent=`Rate data last updated: ${updated}.`;
 }catch(error){result.textContent='Unavailable';statusText.textContent=error.message;statusText.className='status error';}
 finally{document.getElementById('convert').disabled=false;}
}
document.getElementById('convert').addEventListener('click',convert);
document.getElementById('swap').addEventListener('click',()=>{const old=fromSelect.value;fromSelect.value=toSelect.value;toSelect.value=old;currentRates=null;currentBase='';convert();});
fromSelect.addEventListener('change',()=>{currentRates=null;currentBase='';convert();});
toSelect.addEventListener('change',convert);
amountInput.addEventListener('input',()=>{if(amountInput.value!=='' )convert();});
fillSelects();updateFlags();convert();
