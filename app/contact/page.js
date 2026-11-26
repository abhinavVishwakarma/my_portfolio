'use client';
import Faq from "@/components/Contact/Faq";
import faq_data from "@/public/project_data/faq_data"
import '../../style/contact.css'
import { useState } from "react";
import UserMsg from "@/components/common/UserMsg";

const page = () => {

    let [error_message, set_error_messages] = useState("");
    let [success_message, set_success_messages] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('form submitted');
        const { name, email, phone, message } = e.target;

        const form_data = {
            full_name: name.value,
            email: email.value,
            phone_no: phone.value,
            message: message.value
        }

        let errMsg = "";
        const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (form_data.phone_no.replace(/\D/g, '').length < 10) errMsg = "Sorry, Phone number must be at least 10 digits";
        if (form_data.email && !email_regex.test(form_data.email)) errMsg = "Sorry, Your email address is not valid";
        if (!form_data.email) errMsg = "For better reachout, Email address is required";
        if (!form_data.full_name) errMsg = "Sorry, But may i know your name please ?";

        set_error_messages(errMsg);

        if (!errMsg) {
            const res = await fetch('/api/send_email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form_data)
            });

            const data = await res.json();
            console.log("data", data);
            if (res.ok) {
                set_success_messages('Your message has been sent!');
            } else {
                set_error_messages(data?.error || 'Failed to send message');
            }
        }
    }

    return (
        <div className="h-full contact_parent_container w-full pt-20 flex flex-wrap relative">
            {error_message &&
                <div onClick={() => { set_error_messages(''); }} className="absolute h-screen w-full flex justify-center items-center mx-auto bg-[#00000094] cursor-pointer">
                    {<UserMsg message={error_message} code={400} />}
                </div>
            }
            {success_message &&
                <div onClick={() => { set_success_messages(''); }} className="absolute h-screen w-full flex justify-center items-center mx-auto bg-[#00000094] cursor-pointer">
                    {<UserMsg message={success_message} code={200} />}
                </div>
            }


            <div className="faq_container min-w-[461px] w-2/4 p-10">
                <h2 className="text-5xl mt-5 mb-16">Frequently Asked Questions ?</h2>
                {faq_data.map((values, index) => (<Faq key={index} data={values} />))}
            </div>

            <div className="contact_container w-2/4 p-10">
                <h2 className="text-5xl mt-5 mb-16">Contact Us</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form_group mb-5">
                        <label className="text-lg text-white" htmlFor="name">Full Name</label>
                        <input name="name" type="text" id="name" placeholder="Enter your name" />
                    </div>
                    <div className="form_group mb-5">
                        <label className="text-lg text-white" htmlFor="email">Email Address</label>
                        <input name="email" type="text" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="form_group mb-5">
                        <label className="text-lg text-white" htmlFor="phone">Phone No.</label>
                        <input name="phone" type="text" id="phone" placeholder="Enter your Phone no" />
                    </div>
                    <div className="form_group mb-5">
                        <label className="text-lg text-white" htmlFor="message">Message</label>
                        <textarea name="message" id="message" placeholder="Write your message..." ></textarea>
                    </div>
                    <button type="submit" className="mt-2">Send Message</button>
                </form>
            </div>
        </div>
    )
}

export default page;