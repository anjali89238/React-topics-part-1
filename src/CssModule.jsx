import profile from "./assets/profile.png";
// this is how we import and use css module. we can access css module property in this component only unlike external CSS.

import style from "./css/profile.module.css"
function CssModule(){
    return(
      
        <div>
            <div className={style.box}>
                <img className={style.img} src={profile} alt="" />
                <div className={style.heading}>
                       <h1 className={style.heading}>Anjali chauhan</h1>
                       <h2 className={style.heading}>Software Developer</h2>
                </div>
            </div>
        </div>

    )
}
export default CssModule;