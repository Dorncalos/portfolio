import React from 'react'

const Inquiry = () => {
  return (
    <div>






        <button type="button " className="btn btn-primary inquiry" data-bs-toggle="modal" data-bs-target="#exampleModal">
            Inquiry
        </button>


        <div className="modal text-dark" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">




                        <div className="mb-4">
                            <label for="exampleFormControlInput1" className="form-label text-dark">First Name</label>
                            <input type="text" className="form-control text-secondary" id="exampleFormControlInput1" required/>
                        </div>
                        <div className="mb-4">
                            <label for="exampleFormControlTextarea1" className="form-label text-dark">Last Name</label>
                            <input type="text" className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3" required/>
                        </div>
                        <div className="mb-4">
                            <label for="exampleFormControlTextarea1" className="form-label text-dark">Email Address</label>
                            <input  type="email" className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3"  placeholder="name@example.com" required/>
                        </div>
                        <div className="mb-3">
                            <label for="exampleFormControlTextarea1" className="form-label">Project title</label>
                            <input className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3"></input>
                        </div>
                        <div className="mb-3">
                            <label for="exampleFormControlTextarea1" className="form-label">Project description</label>
                            <textarea className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3" required></textarea>
                        </div>




                        <div className="form-check mt-2">
                            <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault"/>
                            <label className="form-check-label" for="flexCheckDefault">
                            The above details are valid
                            </label>
                        </div>





                        
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-primary">Send</button>
                    </div>
                </div>
            </div>
        </div>


      
    </div>
  )
}

export default Inquiry
