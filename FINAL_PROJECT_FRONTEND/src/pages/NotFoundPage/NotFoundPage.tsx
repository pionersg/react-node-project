import banner from "../../shared/assets/banner_register.svg"
import cls from "./NotFoundPage.module.css"


const NotFoundPage = () => {

    return (
        <div className={cls.notfound}>
            <div className={cls.notfound__left}>
                <img src={banner} alt="" />
            </div>
            <div className={cls.notfound__right}>
                <h1>Oops! Page Not Found (404 Error)</h1>
                <p>We're sorry, but the page you're looking for doesn't seem to exist. If you typed the URL manually, please double-check the spelling. If you clicked on a link, it may be outdated or broken.</p>
            </div>
        </div>
    )
}

export default NotFoundPage