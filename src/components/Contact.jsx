import { motion } from "framer-motion"
import { useState } from "react";

const Contact = () => {
    const userDetails = {
        name : "",
        email : "",
        message : "",
    };

    const [userData,setUserData] = useState(userDetails);

    const setValues = (event)=>{
        const {name,value} = event.target;
        setUserData((previous)=>({...previous,[name]:value}));
        
    }

    
    function handleFormSubmit(event){
        event.preventDefault();
        console.log(userData);
        setUserData(userDetails);
    }

    return (
        <motion.div
            initial={{ opacity: 0, x:-200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}

            id='Contact' className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden'>
            <h2 className='text-2xl sm:text-4xl font-semibold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 unde font-light'>With Us</span> </h2>
            <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Ready to Make a Move? Let's Build Your Future Together</p>


            <form onSubmit={handleFormSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input className='w-full border border-gray-400 rounded py-3 px-4 mt-2' type="text" name='name' placeholder='Your Name' value={userData.name} onChange={setValues} required />
                    </div>

                    <div className='w-full md:w-1/2 text-left md:pl-4 my-6 md:my-0'>
                        Your Email
                        <input className='w-full border border-gray-400 rounded py-3 px-4 mt-2' type="email" name='email' value={userData.email} onChange={setValues} placeholder='Your Email' required />
                    </div>

                </div>

                <div className=' md:my-6 text-left'>
                    Message
                    <textarea className='w-full border border-gray-400 rounded py-3 px-4
                    mt-2 h-48 resize-none' name="message" value={userData.message} onChange={setValues} placeholder='Message' required></textarea>
                </div>

                <button className='mt-10 md:mt-0 bg-blue-500 text-white py-3 px-12 font-medium mb-10 rounded hover:bg-blue-600' type='submit' >Send Message</button>
            </form>

        </motion.div>
    )
}

export default Contact