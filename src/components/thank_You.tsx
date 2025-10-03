import '../styles/thank_you.scss';
import ThankYou_img from '../assets/images/icon-thank-you.svg';

export function Thank_You() {
    return(
        <div className='thank_you_content'>
            <img src={ThankYou_img} alt="" />
            <h1>Thank you!</h1>
            <p>Thanks for confirming your subscription! We hope you have fun using out platform. 
                If you ever need support, please feel free to email us at 
                support@loremgaming.com.
            </p>
        </div>
    )
}