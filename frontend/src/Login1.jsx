function Login1 (props){
    return(
        <div className="d-flex justify-content align-items-center bg-light"
            style={{height:"100vh"}}>
                <div
                className="bg-white p-5 shadow rounded"
                style={{width:"400px"}}
                >
                <h1>
                    Campus Complaint Box
                    </h1> 
                    <input type="text"
                    placeholder="Enter Username"
                    className="d-flex justify-content align-items=center bg=light form-control mb-3"
                     />
                     <input type="password"
                     placeholder="Enter password"
                     className="form-control mb-3"
                     />
                     <button
                     className="btn btn-dark w-100"
                     onClick={()=>
                        props.setIsLoggedIn(true)
                     }>
                        Login
                     </button>
                </div> 
                </div>

    )
}
export default Login1;