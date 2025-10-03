import '../styles/add_ons.scss';

type Add_Ons = {
    form:{
        OS:boolean, setOS: (value: boolean) => void,
        LS:boolean, setLS: (value: boolean) => void,
        CP:boolean, setCP: (value: boolean) => void,
        time:boolean
    },
    setsection: (value: number) => void
}

export function Add_Ons({setsection, form}:Add_Ons){
    ////cambiar de section
    let handleSectionChange = (e:number)=>{
        setsection(e);
    }
    ////add_on logic
    //pices per year/month
    let prices = {
        month:{
            OS: '+$1/mo',
            LS: '+$2/mo',
            CP: '+$2/mo'
        },
        year: {
            OS: '+$10/yr',
            LS: '+$20/yr',
            CP: '+$20/yr'
        }
    }
    //Change checked from checkboxes 
    let handleChange_chk = (value: boolean, setValue: (value: boolean) => void) =>{
        setValue(!value);
    }

    return(
        <div className='add_ons_content'>
            <div className="presentation">
                <h1 className='title'>Pick add-ons</h1>
                <p className='description'>Add-ons help enhance your gaming experience.</p>
            </div>
            <form >
                <label htmlFor='online_service' className={`form_input ${form.OS ? 'checked' : 'NOchecked'}`}>
                    <div className='order_group'>
                        <label className={`checkbox ${form.OS ? 'checked' : 'NOchecked'}`}>
                            <input type="checkbox" id="online_service" checked={form.OS} onClick={()=>{handleChange_chk(form.OS, form.setOS)}}/>
                        </label>
                        <div className='chk_info'>
                            <span className='title'>Online service</span>
                            <span className='description'>Access to multiplayer games</span>
                        </div>
                    </div>
                    <span className='price'>{form.time ? prices.year.OS : prices.month.OS} </span>
                </label>
                <label htmlFor='larger_storage' className={`form_input ${form.LS ? 'checked' : 'NOchecked'}`}>
                    <div className='order_group'>
                        <label className={`checkbox ${form.LS ? 'checked' : 'NOchecked'}`}>
                            <input type="checkbox" id="larger_storage" checked={form.LS} onClick={()=>{handleChange_chk(form.LS, form.setLS)}}/>
                        </label>
                        <div className='chk_info'>
                            <span className='title'>Larger storage</span>
                            <span className='description'>Extra 1TB of cloud save</span>
                        </div>
                    </div>
                    <span className='price'>{form.time ? prices.year.LS : prices.month.LS} </span>
                </label>
                <label htmlFor='custom_profile' className={`form_input ${form.CP ? 'checked' : 'NOchecked'}`}>
                    <div className="order_group">
                        <label className={`checkbox ${form.CP ? 'checked' : 'NOchecked'}`}>
                            <input type="checkbox" name="" id="custom_profile" checked={form.CP} onClick={()=>{handleChange_chk(form.CP, form.setCP)}}/>
                        </label>
                        <div className='chk_info'>
                            <span className='title'>Customizable profile</span>
                            <span className='description'>Custom theme on your profile</span>
                        </div>
                    </div>
                    <span className='price'>{form.time ? prices.year.CP : prices.month.CP} </span>
                </label>
            </form>
            <div className='buttons'>
                <button className="button_outline" onClick={()=>{handleSectionChange(2)}}>
                    Go Back
                </button>
                <button className="button" onClick={()=>{handleSectionChange(4)}}>
                    Next Step
                </button>
            </div>
        </div>
    )
}