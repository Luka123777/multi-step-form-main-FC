import type React from 'react';
import '../styles/your_info.scss';

type Your_info_Props = {
    form: {
        email:string, setEmail: (value: string) => void,
        error_email:string, setError_email:(value: string) => void,
        name:string, setName:(value:string) => void,
        error_name:string, setError_name: (value:string) => void,
        phone: string, setPhone: (value:string) => void
        error_phone:string, setError_phone: (value: string) => void,
    },
    setsection: (value: number) => void
}

export function Your_Info({form, setsection}:Your_info_Props){
    ////validacion del input email
    //validacion de email y phone number(helpers)
    const validateEmail = (value: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
    };

    const validatePhoneNumber = (value:string) =>{
        const regex = /^\+?[1-9]\d{7,14}$/;
        return regex.test(value)
    }

    function validateName(value:string) {
        const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?: [A-Za-zÁÉÍÓÚáéíóúÑñ]+)*$/;
        return regex.test(value.trim());
    }

    //validacion de email
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        form.setEmail(value);

        if (!validateEmail(value)){
            if(value === ""){
                form.setError_email("This field is required")
            }
            else{
                form.setError_email("Invalid email");
            }
        } 
        else {
            form.setError_email("");
        }
    };
    //Validacion de los otros inputs(phone number y name)
    const handlePhoneChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        let value = e.target.value;
        form.setPhone(value)

        if (validatePhoneNumber(value)) {
            form.setError_phone('')
        } else{
            if(value === ''){
                form.setError_phone('This field is required')
            } else{
                form.setError_phone('Invalid phone number')
            }
        }
    }

    const handleNameChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        let value = e.target.value;
        form.setName(value);

        if(validateName(value)){
            form.setError_name('');
        } else{
            if(value === ''){
                form.setError_name('This field is required')
            }   
            else{
                form.setError_name('Invalid name')
            }
        }
    }
    ////cambiar de page
    const handlePageChange = () => {
        setsection(2);
    }

    return(
        <div className='your_info_content'>
            <div className="presentation">
                <h1 className='title'>Personal info</h1>
                <p className='description'>Please provide your name, email address, and phone number.</p>
            </div>
            <form>
                <div className='form_input'>
                    <div className='inputInfo_group'>
                        <label htmlFor='name' className='input_title'>Name</label>
                        {form.error_name && <span className='input_error'>{form.error_name}</span>}
                    </div>
                    <input className={`input ${form.error_name !== '' ? 'error' : ''}`} placeholder='e.g. Stephen King' value={form.name} id='name' type="text" onChange={(e)=>{handleNameChange(e)}}/>
                </div>
                <div className='form_input'>
                    <div className='inputInfo_group'>
                        <label htmlFor='email' className='input_title'>Email Address</label>
                        {form.error_email && <span className='input_error'>{form.error_email}</span>}
                    </div>
                    <input className={`input ${form.error_email !== '' ? 'error' : ''}`} placeholder='e.g. stephenking@lorem.com' type='email' id='email' value={form.email} onChange={handleEmailChange}/>
                </div>
                <div className='form_input'>
                    <div className='inputInfo_group'>
                        <label htmlFor='phoneNumber' className='input_title'>Phone Number</label>
                        {form.error_phone && <><span className='input_error'>{form.error_phone}</span></>}
                    </div>
                    <input className={`input ${form.error_phone !== '' ? 'error' : ''}`} placeholder='e.g. +1 234 567 890' id='phoneNumber' type="text" value={form.phone} onChange={(e)=>{handlePhoneChange(e)}}/>
                </div>
            </form>
            <div className="button_container">
                <button onClick={handlePageChange}>
                    Next Step
                </button>
            </div>
        </div>
    )
}