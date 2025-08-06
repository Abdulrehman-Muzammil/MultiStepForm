"use strict"
console.log("clear")
window.addEventListener('DOMContentLoaded',()=>
{
  AppearingStepOne()
})

let p;
let h3;
let Plan=[];

const Next=document.querySelector('#Next');
const back=document.querySelector('#back');
const FirstStep=document.querySelector('#FirstStep'); 
const SecondStep=document.querySelector('#SecondStep');
const ThirdStep=document.querySelector('#ThirdStep');
const FourthStep=document.querySelector('#FourthStep');
const Paragraph=document.querySelector('.FormDiv p');
const Heading=document.querySelector('.FormDiv h1');

/* --------------------------------------------------- */
          /* For Next BUTTON   */
/* --------------------------------------------------- */

Next.addEventListener('click',(e)=>
{
let Form =document.querySelector("[data-step1]");
let Step2 =document.querySelector("[data-step2]");
let Step3 =document.querySelector("[data-step3]");
let Step4 =document.querySelector("[data-step4]");

    if(Form)
    {
        CheckingForm(Form);
    }
    else 
    if(Step2)
    {
        SendingMessage(Step2,2)
        setTimeout(() => {
            RemovingItem(SecondStep,ThirdStep);
            AppearingStepThird();
            }, 1000);
    } 
      else if(Step3)
    {
        SendingMessage(Step3,2)
        setTimeout(() => {
            RemovingItem(ThirdStep,FourthStep);
            AppearingStepFourth();
            }, 1000);
    }  else if(Step4)
    {
        SendingMessage(Step4,2)
         FormFilled()
    }
    
})

/* --------------------------------------------------- */
          /* For Back BUTTON   */
/* --------------------------------------------------- */

back.addEventListener('click',(e)=>
    {
    let Step2 =document.querySelector("[data-step2]");
    let Step3 =document.querySelector("[data-step3]");
    let Step4 =document.querySelector("[data-step4]");
     if(Step2)
        {
            RemovingItem(SecondStep,FirstStep);
            AppearingStepOne();
        }
        else if(Step3)
        {
            RemovingItem(ThirdStep,SecondStep);
            AppearingStepTwo();
        } 
        else if(Step4)
        {
            RemovingItem(FourthStep,ThirdStep);
            AppearingStepThird();
        }
        
    })

/* --------------------------------------------------- */
          /* For Form Validation  */
/* --------------------------------------------------- */
function CheckingForm(Form){
const Name=document.querySelector('#Name_input');
const Email=document.querySelector('#Email_input');
const Phone=document.querySelector('#Phone_input');
const EmailValidation=/^[a-zA-z0-9]+(?:[\.+%][a-zA-z0-9]+)*@[a-zA-z0-9]+\.[a-zA-z0-9]{2,}$/;
const NameValidation=/^[a-zA-Z]{3,}$/;
const NumberValidation=/^(?:[+92|03])+\d{9}$/;
let Boolean=true;

      
if(!EmailValidation.test(Email.value))
{
    document.querySelector('.Error_EmailInput').innerHTML='Please enter a valid email address.';
    Boolean=false;
} else{
    document.querySelector('.Error_EmailInput').innerHTML='';
}

if(!NameValidation.test(Name.value))
{
    document.querySelector('.Error_NameInput').innerText='Username must be 3-15 characters long';
    Boolean=false;
}else  {
    document.querySelector('.Error_NameInput').innerText='';
}

if(!NumberValidation.test(Phone.value.trim()))
{
    Boolean=false;
    document.querySelector('.Error_PhoneInput').innerText='Phone number must be in the format 03123456789.';
}else{
        document.querySelector('.Error_PhoneInput').innerText='';
    }


if(Boolean)
{
    SendingMessage(Form,1);
    setTimeout(() => {
    RemovingItem(FirstStep,SecondStep)
    AppearingStepTwo();
    }, 1000);
}

}

function SendingMessage(ParentElement,i)
{
    document.querySelector('#Successfully_Submit').innerText='Form Is Submited';
    ParentElement.removeAttribute(`data-step${i}`);

}

function RemovingItem(first,second)
{
    first.classList.remove('current');
    if(second)
    {
      second.classList.add('current');
    }
    document.querySelector('#Successfully_Submit').innerText='';
   const parent=document.querySelector('.FormDivCenter');
   parent.innerHTML='';
}

/* --------------------------------------------------- */
          /* For Step 1   */
/* --------------------------------------------------- */

function AppearingStepOne()
{
    back.style.display='none';
    Heading.innerHTML='Personal Info';
   Paragraph.innerHTML='Please Provide Your Email,Name and Phone Number ';
   const parent=document.querySelector('.FormDivCenter');
   const formDiv=document.createElement('form');
formDiv.classList.add('FORM')

   formDiv.setAttribute('data-step1', '')
   formDiv.innerHTML=`
                  <div>
                  <label for="Name">Name</label>
                  <input type="text" placeholder="e.g Abdulrehman" id="Name_input"/>
                  <span class="Error_NameInput"></span>
                </div>

                <div>
                  <label for="Email">Email Address</label>
                  <input type="email" placeholder="e.g test@gmail.com" id="Email_input" />
                  <span class="Error_EmailInput"></span>
                </div>

                <div>
                  <label for="number">Phone Number</label>
                  <input type="number" placeholder="e.g 03213525875"  id="Phone_input" />
                  <span class="Error_PhoneInput"> </span>
                </div>
   `
   parent.appendChild(formDiv);

}

/* --------------------------------------------------- */
          /* For Step 2   */
/* --------------------------------------------------- */

function AppearingStepTwo()
{
    back.style.display='block';

   Heading.innerHTML='Select Your Plan';
   Paragraph.innerHTML='You Have Option Of Monthly Or Yearly Billings'
   const ForPlan=document.createElement('div');
   const parent=document.querySelector('.FormDivCenter');
   ForPlan.setAttribute('data-step2', '')

    ForPlan.classList.add('ForPlan');
    ForPlan.innerHTML=`
    <div class="Pakages">

                  <div class="Arcade pakageBox">
                    <div>
                      <img src="./assets/images/icon-arcade.svg" alt="">
                    </div>
                    <div class="Pakage_Details">
                      <h3>Arcade</h3>
                      <p>$9/ <span id="mont_Year">mon</span></p>
                    </div>
                  </div>

                  <div class="Advanced pakageBox">
                    <div>
                      <img src="./assets/images/icon-advanced.svg" alt="">
                    </div>
                    <div  class="Pakage_Details">
                      <h3>Advanced</h3>
                      <p>$12/ <span id="mont_Year">mon</span></p>
                    </div>
                  </div>

                  <div class="Pro pakageBox">
                    <div>
                      <img src="./assets/images/icon-pro.svg" alt="">
                    </div>
                    <div class="Pakage_Details">
                      <h3>Pro</h3>
                      <p>$15/ <span id="mont_Year">mon</span></p>
                    </div>
                  </div>

                  
                </div>
                <div class="toggle-container">
                  <span class="toggle-label active" id="monthly">Monthly</span>
              
                  <label class="switch">
                    <input type="checkbox" id="toggleSwitch">
                    <span class="slider"></span>
                  </label>
              
                  <span class="toggle-label" id="yearly">Yearly</span>
                </div>
    `;
    parent.appendChild(ForPlan);

/* --------------------------------------------------- */
          /* For Toggler    */
/* --------------------------------------------------- */

    const toggle = document.getElementById('toggleSwitch');
    const monthly = document.getElementById('monthly');
    const yearly = document.getElementById('yearly');
    const mont_Year = document.querySelectorAll('#mont_Year');

function convertMonthToYear(str)
{
    mont_Year.forEach(element => {
        element.innerText=str;
        
    });
}
    toggle.addEventListener('change', () => {
      if (toggle.checked) {
        monthly.classList.remove('active');
        yearly.classList.add('active');
        convertMonthToYear('Year');
      } else {
        monthly.classList.add('active');
        yearly.classList.remove('active');
        convertMonthToYear('mon');
        
      }
    });

/* --------------------------------------------------- */
          /* For Click Event To CATCH DATA FROM PAKAGES    */
/* --------------------------------------------------- */
const Pakages=document.querySelectorAll('.pakageBox');
Pakages.forEach((ele)=>
{
    ele.addEventListener(('click'),(e)=>
    {
      Pakages.forEach((element)=> element.classList.remove('Active'))
         h3=ele.querySelector('h3').innerText;
         p=ele.querySelector('p').innerText;
         ele.classList.toggle('Active')
    })
})

}

/* --------------------------------------------------- */
          /* For Step 3   */
/* --------------------------------------------------- */

function AppearingStepThird()
{
    back.style.display='block';

/* --------------------------------------------------- */
          /* For ShowingEITHER MONTH OR YEAR */
   const MONTH_YEAR=p.replace(/[\$\d\/\s]+/, '');
/* --------------------------------------------------- */

   Heading.innerHTML='Pick Add-ons';
   Paragraph.innerHTML='Add-ons help enhance your gaming experience'
   const ForService=document.createElement('div');
   const parent=document.querySelector('.FormDivCenter');
   ForService.setAttribute('data-step3', '')
    ForService.classList.add('Services');
    ForService.innerHTML=`
    <div class="ServiceBox">
              <div>
                <input type="checkbox">
              </div>
              <div class="Services_Details">
                <h3>Online Services</h3>
                <p>Acces To multiple games</p>
              </div>
              <span>+$1/${MONTH_YEAR}</span>
            </div> 
            <div class="ServiceBox">
              <div>
                <input type="checkbox">
              </div>
              <div class="Services_Details">
                <h3>Large Storage</h3>
                <p>Extra 1TB Of Cloud</p>
              </div>
              <span>+$2/${MONTH_YEAR}</span>
            </div> 
            
            <div class="ServiceBox">
              <div>
                <input type="checkbox">
              </div>
              <div class="Services_Details">
                <h3>Custumizable Profile</h3>
                <p>Custom theme on your profile</p>
              </div>
              <span>+$3/${MONTH_YEAR}</span>
            </div>
    `;
    parent.appendChild(ForService);

    const togglers=document.querySelectorAll('.ServiceBox input')

    togglers.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const Parent_div=e.target.parentElement.parentElement;
            const value_h3=Parent_div.querySelector('h3').innerText;
            const value_p=Parent_div.querySelector('span').innerText;

            Parent_div.classList.toggle('Active');

            if (toggle.checked) {
              Plan.push({value_h3,value_p});
            } else {
            const newArr_h3=Plan.filter((item)=> item !== ({value_h3,value_p}));
            const idx_h3=Plan.indexOf(newArr_h3);
                Plan.splice(idx_h3, 1);
            }
          });
    });

}

/* --------------------------------------------------- */
          /* For Step 4   */
/* --------------------------------------------------- */
function AppearingStepFourth() {
  back.style.display = 'block';
  /* --------------------------------------------------- */
          /* For ShowingEITHER MONTH OR YEAR */
   const MONTH_YEAR=p.replace(/[\$\d\/\s]+/, '');
/* --------------------------------------------------- */

  Heading.innerHTML = 'Fishing Up';
  Paragraph.innerHTML = 'Double check everything looks ok before confirming.';

  const LastDiv = document.createElement('div');
  LastDiv.setAttribute('data-step4', '');
  LastDiv.classList.add('BillDiv');

  LastDiv.innerHTML = `
    <div>
      <div class="plan_Bill">
        <div class="plan_Bill_child">
          <h3>${h3}</h3>
          <a href="#" onclick="AppearingStepTwo()">Hello</a>
        </div>
        <span>${p}</span>
      </div>
      <div class="Addon_bill">
        
      </div>
    </div>
    <div class="TotalBill">
      <h3>Total/(month)</h3>
      <span class="totalAmount">+$0/mon</span>
    </div>
  `;

  // Select addon and total span inside LastDiv
  const addonBill = LastDiv.querySelector('.Addon_bill');
  const totalAmountSpan = LastDiv.querySelector('.totalAmount');

  // Start total with the main plan price (convert "+$10/mon" to 10)
  let total = parseInt(p.replace(/[^\d]/g, ''));

  // Add all addon prices
  Plan.forEach((ele) => {
    const div = document.createElement('div');
    div.classList.add('Addon_bill-child');
    div.innerHTML = `
      <h3>${ele.value_h3}</h3>
      <span>${ele.value_p}</span>
    `;
    addonBill.appendChild(div);

    // Extract and add numeric price from addon
    const addonPrice = parseInt(ele.value_p.replace(/[^\d]/g, ''));
    total += addonPrice;
  });

  // Show final total
  totalAmountSpan.textContent = `+$${total}/${MONTH_YEAR}`;

  // Finally add to DOM
  document.querySelector('.FormDivCenter').appendChild(LastDiv);
}

function FormFilled()
{
  const parent=document.querySelector('.FormDiv');

  parent.innerHTML=`<div class="Thanks_ForSumbit">
              <div>
                <img src="./assets/images/icon-thank-you.svg" alt="">
              </div>
              <div class="Tanks_description">
                <h3>Thank You </h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt ea nisi quos, doloribus maxime adipisci, quae, inventore necessitatibus reprehenderit similique aliquid animi porro enim culpa? Impedit assumenda illo inventore. Architecto culpa, tempora hic commodi deleniti necessitatibus aut molestiae. Ipsa, sequi!</p>
              </div>
            </div>`;
}