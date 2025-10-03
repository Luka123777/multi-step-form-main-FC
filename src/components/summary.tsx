import { useEffect } from 'react';
import Swal from 'sweetalert2';
import '../styles/summary.scss';

type Summary = {
    val:{
       CP: boolean, LS: boolean, OS: boolean,
       error_email: string, error_name: string, error_phone: string,
       plan: number, price: number, time: boolean,
       setTime: (value: boolean) => void
    },
    setsection: (value: number) => void
}

export function Summary({val, setsection}:Summary){
    ////cambiar de section.
    let handleSectionChange = (e:number)=>{
        setsection(e);
    }

    ////Test
    useEffect(()=>{
        console.log(getPriceValue)
    }, [val.time])

    //plan(time) title logic and price base
    const plans: Record<number, string> = {
        0: 'Select a plan first',
        1: "Arcade",
        2: "Advanced",
        3: "Pro"
    };

    const getPriceValue = (time: boolean, plan: number) =>{
        const priceBase: Record<number, Record<number, number>>= {
        0: {
            0: 0, 1: 9, 2: 12, 3: 15},
        1: {
            0: 0, 1: 90, 2: 120, 3: 150}
        };
        let PBT = priceBase[time ? 1 : 0] [plan]; //price base total

        return PBT; 
    };
    ////Total price logic
    const getTotalPrice = ()=>{
        let PBT = getPriceValue(val.time, val.plan);

        if(val.OS && val.time === true) {
            PBT = PBT + 10;
        }
        if(val.LS && val.time === true) {
            PBT = PBT + 20;
        }
        if(val.CP && val.time === true) {
            PBT = PBT + 20;
        }

        if(val.OS && val.time === false) {
            PBT = PBT + 1;
        }
        if(val.LS && val.time === false) {
            PBT = PBT + 2;
        }
        if(val.CP && val.time === false) {
            PBT = PBT + 2;
        }

        return PBT
    };

    ////confirm button logic
    const ConfirmButton = () =>{
        let errorDetected:boolean = false;
        
        if((val.error_email === '') && (val.error_name === '') && (val.error_phone === '')){
            console.log('Todo en orden' + errorDetected);
        } else{
            errorDetected = true;
            console.log('there is an error: ' + errorDetected);
        }

        if((errorDetected !== true) && (val.plan !== 0)){
            setsection(5);
        }
        else{
            Swal.fire({
                title: 'Error',
                text: 'Complete all the previous steps to confirm.',
                icon: 'error',
                customClass:{
                    title: 'my_title',
                    popup: 'my_popup'
                }
            })
        }
    }

    return(
        <div className='summary_content'>
            <div className="presentation">
                <h1 className='title'>Finishing up</h1>
                <p className='description'>Double check everything looks OK before confirming.</p>
            </div>
            <form>
                <div className="summary_container">
                   <div className='special_group'>
                        <div className='plan-group'>
                            <span className='plan'>
                                {plans[val.plan]} ({val.time ? 'Yearly' : 'Monthly'})
                            </span>
                            <a href="#" onClick={()=>{val.setTime(!val.time)}}>Change</a>
                        </div>
                        <span className='plan_price'>{`$${getPriceValue(val.time, val.plan)}`}</span>
                   </div>
                   {val.OS ? 
                        <div className="group">
                            <span className='add-ons_name'>Online service</span>
                            <span className='add-ons_price'>{!val.time ? '+$1/mo' : '+$10/yr'}</span>
                        </div>
                        : ""
                    }
                    {val.LS ? 
                        <div className="group">
                            <span className='add-ons_name'>Larger storage</span>
                            <span className='add-ons_price'>{!val.time ? '+$2/mo' : '+$20/yr'}</span>
                        </div>
                            : ""
                    }
                    {val.CP ? 
                        <div className="group">
                            <span className='add-ons_name'>Customizable profile</span>
                            <span className='add-ons_price'>{!val.time ? '+2/mo' : '+$20/yr'}</span>
                        </div>
                        : ""
                    }
                </div> 
                <div className='total_container'>
                    <span className='total_title'>
                        Total(per {val.time ? 'year' : 'month'})
                    </span>
                    <span className='total_price'>
                        {`+$${getTotalPrice()}/${val.time ? 'yr' : 'mo'}`}
                    </span>
                </div>
            </form>
            <div className='buttons'>
                <button className="button_outline" onClick={()=>{handleSectionChange(3)}}>
                    Go Back
                </button>
                <button className="button" onClick={()=>{ConfirmButton()}}>
                    Confirm
                </button>
            </div>
        </div>
    )
}