import Swal from "sweetalert2";

type buttons_mobile_Props = {
    setsection: (value: number) => void;
}

export function BtnGroup_YI({setsection}:buttons_mobile_Props) {
    const handlePageChange = (e:number)=>{
        setsection(e);
    }
    return(
        <div className="button_container">
            <button className="button" onClick={()=>{handlePageChange(2)}}>
                Next Step
            </button>
        </div>
    )
};

export function BtnGroup_SyP({setsection}:buttons_mobile_Props) {
    const handlePageChange = (e:number)=>{
        setsection(e);
    }
    return(
        <div className="button_container">
            <button className="button_outline" onClick={()=>{handlePageChange(1)}}>
                Go Back
            </button>

            <button className="button" onClick={()=>{handlePageChange(3)}}>
                Next Step
            </button>
        </div>
    )
};

export function BtnGroup_addOns({setsection}:buttons_mobile_Props) {
    const handlePageChange = (e:number)=>{
        setsection(e);
    }
    return(
        <div className="button_container">
            <button className="button_outline" onClick={()=>{handlePageChange(2)}}>
                Go Back
            </button>

            <button className="button" onClick={()=>{handlePageChange(4)}}> 
                Next Step
            </button>
        </div>
    )
};

type BtnGroup_Suma_Props = {
    val: {
        error_email: string, error_name: string, error_phone: string,
        plan: number, setsection: (value: number) => void

    }
}
export function BtnGroup_Suma({val}: BtnGroup_Suma_Props) {
    const handlePageChange = (e:number)=>{
        val.setsection(e);
    }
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
            val.setsection(5);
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
        <div className="button_container">
            <button className="button_outline" onClick={()=>{handlePageChange(3)}}>
                Go Back 
            </button>

            <button className="button" onClick={()=>{ConfirmButton()}}>
                Confirm
            </button>
        </div>
    )
};