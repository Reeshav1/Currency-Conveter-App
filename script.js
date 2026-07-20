  const countryOPtion=  document.querySelectorAll(".dropdown");
  let countryCode=Object.keys(countryList)
  let button=document.querySelector(".btn")
  let text=document.querySelector(".text")
  
 
countryOPtion.forEach((dropdown)=>{
     dropdown.addEventListener("change",()=>{
      updateFlag(dropdown)
    })
      countryCode.forEach((code)=>{
      let option= document.createElement("option")
      option.value=code;
      option.innerText=code;
      countryOPtion[0].value = "NPR";
      countryOPtion[1].value = "USD";
      updateFlag(countryOPtion[0]);
      updateFlag(countryOPtion[1]);
      dropdown.appendChild(option);
      })  
    }
  )


  function updateFlag(dropdown){
    let countryCode=countryList[dropdown.value];
    let newImg= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = dropdown.parentElement.querySelector("img");
    img.src= newImg;
      }

  async function getExchangeRate(){
  let amount = document.querySelector("#amount ");
  let amtVal = amount.value;
  let fromCurr=countryOPtion[0].value;
  let toCurr=countryOPtion[1].value;
  console.log(amtVal)
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  } 
    const URL = `https://open.er-api.com/v6/latest/${fromCurr}`;
    let response = await fetch(URL);
    let data=await response.json();
    let rate=data.rates[toCurr];
    let finalAmt= amtVal*rate;
    console.log(finalAmt);
    text.innerText=`${amtVal} ${fromCurr} = ${finalAmt} ${toCurr}`;
  }

  button.addEventListener("click",()=>{
  getExchangeRate();
  })
  