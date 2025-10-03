
type MenuForm_Props = {
    setsection: (value: number) => void,
    section: number;
}

export function Menu_form({setsection, section}:MenuForm_Props ){

    return(
        <div className='menu_form_content'>
            <article className='your_info'>
                <a onClick={()=>{setsection(1)}} className={section === 1 ? 'indexActive': 'indexInactive'}>1</a>
                <a href='#' onClick={()=>{setsection(1)}} className='link_container'>
                    <p className='step'>STEP 1</p>
                    <p className='title'> YOUR INFO</p>
                </a>
            </article>
            <article className='select_plan'>
                <a onClick={()=>{setsection(2)}} className={section === 2 ? 'indexActive': 'indexInactive'}>2</a>
                <a href='#' onClick={()=>{setsection(2)}} className='link_container'>
                    <p className='step'>STEP 2</p>
                    <p className='title'> SELECT PLAN</p>
                </a>
            </article>
            <article className='add_ons'>
                <a onClick={()=>{setsection(3)}} className={section === 3 ? 'indexActive': 'indexInactive'}>3</a>
                <a href='#' onClick={()=>{setsection(3)}} className='link_container'>
                    <p className='step'>STEP 3</p>
                    <p className='title'> ADD-ONS</p>
                </a>
            </article>
            <article className='summary'>
                <a onClick={()=>{setsection(4)}} className={section === 4 ? 'indexActive': 'indexInactive'}>4</a>
                <a href='#' onClick={()=>{setsection(4)}} className='link_container'>
                    <p className='step'>STEP 4</p>
                    <p className='title'> SUMMARY</p>
                </a>
            </article>
        </div>
    )
}