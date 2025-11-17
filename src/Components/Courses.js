import React from 'react'

const Courses = () => {
  return (
    <div>



<button type="button" className="btn btn-warning register" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
  Register Now
</button>


<div className="modal text-body-secondary" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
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
            <label for="exampleFormControlTextarea1" className="form-label text-dark">About</label>
            <input className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3" placeholder="What is your website about" required></input>
        </div>
        <div className="mb-3">
            <label for="exampleFormControlTextarea1" className="form-label text-dark">Website description</label>
            <textarea className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3" placeholder="Describe your website" required></textarea>
        </div>





      <div className="input-group mb-4">
        <label className="input-group-text text-dark" for="inputGroupSelect01">Course</label>
        <select className="form-select text-secondary" id="inputGroupSelect01" required>
          <option selected>Choose...</option>
          <option value="1">HTML5</option>
          <option value="2">CSS3</option>
          <option value="3">JAVASCRIPT</option>
          <option value="4">HTML5 and CSS3</option>
          <option value="5">HTML5, CSS3 and JAVASCRIPT (Frontend)</option>
        </select>
      </div>



      <div className="input-group mb-4">
        <label className="input-group-text text-dark" for="inputGroupSelect01">Level</label>
        <select className="form-select text-secondary" id="inputGroupSelect01" required>
          <option selected>Choose...</option>
          <option value="1">Absolute begginer</option>
          <option value="2">I know basics</option>
          <option value="3">Intermediate level</option>
          <option value="4">Want to broaden knowledge</option>
        </select>
      </div>



      <div className="mb-3">
        <label for="exampleFormControlTextarea1" className="form-label text-dark">Any additional information (Optional)</label>
        <textarea className="form-control text-secondary" id="exampleFormControlTextarea1" rows="3"></textarea>
      </div>



      <div className="form-check mt-2">
        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault"/>
        <label className="form-check-label text-dark" for="flexCheckDefault">
          The above details are valid
        </label>
      </div>
     



      <p className="mt-5 text-dark">Please read the following terms and conditions</p>
      <div className="accordion accordion-flush" id="accordionFlushExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
              Data Privacy
            </button>
          </h2>
          <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the first item's accordion body.</div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
              Classes
            </button>
          </h2>
          <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the second item's accordion body. Let's imagine this being filled with some actual content.</div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
              Payment
            </button>
          </h2>
          <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the third item's accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>

              <div className="form-check mt-2 text-dark" >
                <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault"/>
                <label className="form-check-label" for="flexCheckDefault">
                  I agree with the Terms and Conditions
                </label>
              </div>

          </div>
        </div>
      </div>



      






      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" className="btn btn-primary">Submit</button>
      </div>
    </div>
  </div>
</div>


      
    </div>
  )
}

export default Courses
