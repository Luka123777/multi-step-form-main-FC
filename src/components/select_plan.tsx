import '../styles/select_plan.scss';
import { Custom_Switch } from './Custom_Switch';
// import Switch from '@mui/material/Switch';

import AdvancedImg from '../assets/images/icon-advanced.svg';
import ArcadeImg from '../assets/images/icon-arcade.svg';
import ProImg from '../assets/images/icon-pro.svg';


type Select_Your_Plan = {
    form:{
        plan:number, setPlan: (value: number) => void,
        time: boolean, setTime: (value: boolean) => void,
        price: number, setPrice: (value: number) => void
    },
    setsection: (value: number) => void
}

export function Select_Plan({form, setsection}:Select_Your_Plan){
    ////Switch logic
    /**false: yearly, true: monthly */ 
    const handleSwitchChange = () =>{
        form.setTime(!form.time);
    }
    //Precios mensuales/anuales
    let prices = {
        monthly: {
            arcade: "$9/mo",
            advanced: '$12/mo',
            pro: '$15/mo'
        },
        yearly: {
            arcade: "$90/yr",
            advanced: '$120/yr',
            pro: '$150/yr',
            months_free: "2 months free"
        }
    }

    ////cambiar de section
    let handleSectionChange = (e:number)=>{
        setsection(e);
    }

    return(
        <div className='Select_plan_content'>
            <div className="presentation">
                <h1>Select your plan</h1>
                <p className='presentation_text'>You have the option of monthly or yearly biling.</p>
            </div>
            <form action="">
                <div className="choisesPlan_container">
                    <label htmlFor="arcade" className={`radio-label ${form.plan === 1 ? 'active' : 'inactive' }`}>
                        <input type="radio" name="plan" id="arcade" onClick={()=>{form.setPlan(1)}}/>
                        <img src={ArcadeImg} alt="Arcade"/>
                        <div className='Plan-text_content'>
                            <span className='title'>Arcade</span>
                            <span className='prices'>{form.time === false ? prices.monthly.arcade : prices.yearly.arcade}</span>
                            {form.time && <span className='free_months'>{prices.yearly.months_free}</span> }
                        </div>
                    </label>
                    <label htmlFor="advanced" className={`radio-label ${form.plan === 2 ? 'active' : 'inactive' }`}>
                        <input type="radio" name="plan" id="advanced" onClick={()=>{form.setPlan(2)}}/>
                        <img src={AdvancedImg} alt="Advanced"/>
                        <div className="Plan-text_content">
                            <span className='title'>Advanced</span>
                            <span className='prices'>{form.time === false ? prices.monthly.advanced : prices.yearly.advanced}</span>
                            {form.time && <span className='free_months'>{prices.yearly.months_free}</span> }
                        </div>
                    </label>
                    <label htmlFor="pro" className={`radio-label ${form.plan === 3 ? 'active' : 'inactive' }`}>
                        <input type="radio" name="plan" id="pro" onClick={()=>{form.setPlan(3)}}/>
                        <img src={ProImg} alt="Pro"/>
                        <div className='Plan-text_content'>
                            <span className='title'>Pro</span>
                            <span className='prices'>{form.time === false ? prices.monthly.pro : prices.yearly.pro}</span>
                            {form.time && <span className='free_months'>{prices.yearly.months_free}</span> }
                        </div>
                    </label>
                </div>
                <div className='time_choise_container'>
                    <div className="text_group">
                        <p className={`time_select ${!form.time ? 'active' : ''}`}>Monthly</p>
                        <Custom_Switch className='switch' checked={form.time} onChange={()=>{handleSwitchChange()}}></Custom_Switch>
                        <p className={`time_select ${form.time ? 'active' : ''}`}>Yearly</p>
                    </div>
                </div>
            </form>
            <div className='buttons'>
                <button className="button_outline" onClick={()=>{handleSectionChange(1)}}>
                    Go Back
                </button>
                <button className="button" onClick={()=>{handleSectionChange(3)}}>
                    Next Step
                </button>
            </div>
        </div>
    )
}