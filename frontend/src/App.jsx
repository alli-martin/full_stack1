import { useState, useEffect } from "react";
import ContactList from "./ContactList";
import "./App.css";
import ContactForm from "./ContactForm";

function App() {
  //const [contacts, setContacts] = useState([{"firstName":"Allison", "lastName" : "Martin", "email" : "email", id:1 }]);
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false)  //modal is a popup that opens a mini window for the user to update contact
  const [currentContact, setCurrentContact] = useState({})  //This stores the contact we are currently editing

  //as soon as useeffects happens its gonna call the fetchContacts function which the async sectionwhich gives us contacts and sets it in the state
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    //waits a second before senting the contacts back
    const response = await fetch("http://127.0.0.1:5000/contacts"); //sends a reques to the backend to get contacts, fetch is used to send a request(default get request )
    const data = await response.json();
    setContacts(data.contacts); //this returns the json contacts
    
  };

  const closeModal = () => {
    setIsModalOpen(false)
    setCurrentContact({}) //resets the current contact
  }
  const openCreateModal = () =>{  //modal is being opened in two ways, for editing a contact and deleteing a contacts
    if (!isModalOpen) setIsModalOpen(true) //this will open modal if it is not opened already

  }
    const openEditModal =(contact) => { //open the modal with our contact
    // if modal is open it will return, if not we will set current contact then open the modal
      if (isModalOpen) return
      setCurrentContact(contact)
      setIsModalOpen(true)
    }
   
    const onUpdate =()=> {
      closeModal()
      fetchContacts() // gets contacts again after updating 
    }

  //render contact form
  return (
    <>
      <ContactList contacts={contacts} updateContact={openEditModal} updateCallback={onUpdate} / >
       {/* Button that opens the modal */}
      <button onClick={openCreateModal}>Create New Contact </button> 
      {
        //displays the modal
        isModalOpen && <div className ="modal">
          <div className ="modal-content">
            <span className = "Close" onClick = {closeModal}>&times;</span> {/* &times; creates an X that closes the pop up */}
            <ContactForm existingContact={currentContact}  updateCallback={onUpdate}/>
          </div>
        </div>
      }
    </>
  );
}

export default App;
