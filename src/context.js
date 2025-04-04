import React, {useContext, useRef} from 'react'
import emailjs from 'emailjs-com'
import {useState} from 'react'




const AppContext = React.createContext()


const AppProvider = ({children}) => {
  
    const formRef = useRef()

    const [message, setMessage] = useState('')
    const [mail, setMail] = useState('')
    const [subject, setSubject] = useState('')
    const [person, setPerson] = useState('')











    const sendEmail = (e) => {
        
        e.preventDefault()
            
        emailjs
            .sendForm(
                'service_164kaxf',
                'template_gk6hfmw',
                formRef.current,
                'cgGG_2HCzqDEITRhC'
            )
            .then((result) => {
                console.log('email sent successfully' , result.text)
                alert('message sent!')
            })
            .catch((error) => {
                console.error('Error sending mail:', error)
                alert('Failed to send message!')
            })

            setMail('')
            setPerson('')
            setSubject('')
            setMessage('')

           
        
    }






 
 
   
   
 


  




  
    return <AppContext.Provider value={{ sendEmail, formRef, mail, message, subject, person, setMessage, setMail, setSubject, setPerson
       
                                }}>
        {children}
    </AppContext.Provider>

 }


export const useGlobalContext = () =>{
    return useContext(AppContext)
}

export { AppContext, AppProvider} 

