import { useState, type FormEvent } from "react"
import { login, register, type IUserResponce } from "../../shared/API/api"
import banner from "../../shared/assets/banner_register.svg"
import logo from "../../shared/assets/logo.svg"
import cls from "./UserForm.module.css"
import { useNavigate } from "react-router-dom"


const UserForm = () => {
    const [mode, setMode] = useState<"login" | "register">("register")
    const [email, setEmail] = useState("")
    const [fullname, setFullname] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [err, setErr] = useState("")
    const [user, setUser] = useState<IUserResponce | null>(null)
    const navigate = useNavigate()

    const onHandleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        try {
            const { data } = mode === "login"
                ? await login(email, password)
                : await register(email, fullname, username, password)
            const auth = data as IUserResponce
            setUser(auth)
            localStorage.setItem("token", auth.token)

            navigate("/home")

        } catch (err) {
            setErr(mode === "login" ? "Incorrect login or password" : "Could not register")
        }
    }

    return (
        <div className={cls.userform}>
            <div className={cls.userform__left}>
                <img src={banner} alt="" />
            </div>
            <div className={cls.userform__right}>
                <form className={cls.form} action="" onSubmit={onHandleSubmit}>
                    <img src={logo} alt="" />
                    <input type="text" placeholder="E-Mail" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                    {
                        mode === "register" && <input type="text" placeholder="Fullname" value={fullname} onChange={(e) => { setFullname(e.target.value) }} />
                    }
                    {
                        mode === "register" && <input type="text" placeholder="Username" value={username} onChange={(e) => { setUsername(e.target.value) }} />
                    }
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <div className={cls.buttonRow}>
                        <button type="submit">
                            {mode === "login" ? "Login" : "Sing Up"}
                        </button>
                        <div className={cls.divider}>
                            <span>OR</span>
                        </div>
                        <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")}>
                            {mode === "login" ? "Register" : "Login"}
                        </button>
                    </div>
                </form>
                <div className={cls.info}>
                    {mode === "login" ? (
                        <>
                            Don't have an account?{" "}
                            <span onClick={() => setMode("register")}>Sign up</span>
                        </>
                    ) : (
                        <>
                            Have an account?{" "}
                            <span onClick={() => setMode("login")}>Log in</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default UserForm