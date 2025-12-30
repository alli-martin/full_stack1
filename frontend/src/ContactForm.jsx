import {useState} from "react";

const ContactForm = ({ existingContact ={}, updateCallback}) => {  //updatecallback is what is called when we preform anyupdates
    const [firstName, setFirstName] = useState(existingContact.firstName ||"");     //we are using existingContacts if it already exists
    const [lastName, setLastName] = useState(existingContact.lastName || "");                         // if there is an old contact, put in the info or an empty string
    const [email, setEmail] = useState(existingContact.email || "");

    // have to know if we are updating or creating a new contact, other code has to be changed if it is being updated as oppoosed to creating
    const updating= Object.entries(existingContact).length !== 0   //this means that if there is an object that is passed that has at least one entry in it, it means we are updating it(existing data is there) if not it's creating a new contact

    const onSubmit = async (e) => {
        e.preventDefault()

        //javascript object
        const data = {
            firstName,
            lastName,
            email
        }
        const url = "http://127.0.0.1:5000/" +(updating ? `update_contact/${existingContact.id}` : "create_contact") //Changing the URL: if we are updating the update_contact will be called but the id from existing contact has to be passed, otherwise it will just be create_contact added to the URL
        const options = {
            method: updating ? "PATCH" : "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)  //converst JS object into json object
        }
        const response = await fetch(url, options)         //send request *using await there has to be a async

        //checking if it was successful
        if(response.status !== 201 && response.status !==200){
            const data =await response.json()
            alert(data.message)
        }   
        else {
              updateCallback()  //The updateCallback will tell the App.jsx that there was an update or change and this will close the modal and then update the data from the contactList
        }
    }
    return (
        <form onSubmit ={onSubmit}>
            <div>
                <label htmlFor="firstName">FirstName:</label>
                <input
                    type="text"
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    />
            </div>
            <div>
                <label htmlFor="lastName">LastName:</label>
                <input
                    type="text"
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input
                    type="text"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <button type="submit">{updating ? "Update" : "Create"}</button>
        </form>
    );

};

export default ContactForm