import './styles/app.scss';
import { Menu_form } from './components/menu_form';
import { Your_Info } from './components/your_info';
import { Select_Plan } from './components/select_plan';
import { Add_Ons } from './components/add_ons';
import { Summary } from './components/summary';
import { Thank_You } from './components/thank_You';
import { BtnGroup_YI } from './components/buttons_mobile';
import { BtnGroup_SyP } from './components/buttons_mobile';
import { BtnGroup_addOns } from './components/buttons_mobile';
import { BtnGroup_Suma } from './components/buttons_mobile';

import { useEffect, useState } from 'react';

function App() {
  ////Cambiar de pagina de form
  const [section, setsection] = useState<number>(1);
  
  const MenuForm_Props = {
    setsection,
    section
  }

  ////vaidacion de inputs del form 
  // correo electronico
  const [email, setEmail] = useState<string>("");
  const [error_email, setError_email] = useState<string>("");

  //name
  const [name, setName] = useState<string>('');
  const [error_name, setError_name] = useState<string>('');

  //phone
  const [phone, setPhone] = useState<string>('');
  const [error_phone, setError_phone] = useState<string>('');

  //Props para your_info
  const Your_Info_Props = {
    email, setEmail, error_email, setError_email,
    name, setName, error_name, setError_name,
    phone, setPhone, error_phone, setError_phone
  };

  ////Validacion de Select_Your_Plan
  const [plan, setPlan] = useState<number>(0);
  const [time, setTime] = useState<boolean>(false); //Importante para los precios.

  //Precio total
  const [price, setPrice] = useState<number>(0)

  //props para select_Your_Plan
  let Select_Your_Plan = {
    plan, setPlan,
    time, setTime,
    price, setPrice
  }

  ////ADD-ONS validation
  const [OS, setOS] = useState<boolean>(false); //online service
  const [LS, setLS] = useState<boolean>(false); //larger sotrage
  const [CP, setCP] = useState<boolean>(false); //Customizable profile

  //props for add-ons
  let add_ons = {
    OS, setOS,
    LS, setLS,
    CP, setCP,
    time
  }

  //props for summary(total)
  let summary = {
    error_email, error_name, error_phone,
    plan, price, time, 
    CP, LS, OS,
    setTime
  }

  //props for BtnGroup_Suma(confirm button);
  let btn_group_suma = {
    error_email, error_name, error_phone,
    plan, setsection
  }

  ////test
  let confirm_form = {
    error_name, error_email, error_phone, plan, time, price, OS, LS, CP
  }
  useEffect(()=>{
    console.log('valores para confirmar submit ', confirm_form)
  }, [section])

  return (
    <>
     <div className="content">
        <div className="form_content">
          <div className="menu-container">
            <Menu_form {...MenuForm_Props}/>
          </div>
          <div className="form-container">
            {section === 1 && <Your_Info form={Your_Info_Props} setsection={setsection}/>}
            {section === 2 && <Select_Plan form={Select_Your_Plan} setsection={setsection}/>}
            {section === 3 && <Add_Ons form={add_ons} setsection={setsection}/> }
            {section === 4 && <Summary val={summary} setsection={setsection}/> }
            {section === 5 && <Thank_You/>}
          </div>
        </div>
        <div className={`mobile_navigation ${ [2,3,4].includes(section) ? 'active' : 'inactive'}`}>
          {section === 2 && <BtnGroup_SyP setsection={setsection}/>}
          {section === 3 && <BtnGroup_addOns setsection={setsection}/>}
          {section === 4 && <BtnGroup_Suma val={btn_group_suma}/>}
        </div>
        <div className={`mobile_navigation_first ${section === 1 ? 'active' : 'inactive'}`}>
          {section === 1 && <BtnGroup_YI setsection={setsection}/>}
        </div>
     </div>
    </>
  )
}

export default App
