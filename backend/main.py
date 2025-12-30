# building api and structure

from flask import request, jsonify 
from config import app, db
from models import Contact

#get method
@app.route("/contacts", methods=["GET"])    #decker, validates method to only get method for that url
def get_contacts():
    contacts = Contact.query.all()
    #have to turn python into json in the return(which is a method in models; to_json)
    json_contacts = list(map(lambda x: x.to_json(), contacts)) #calls contact list method and creates a list for it. lambda is a short cut to write a function in one line.
    return jsonify({"contacts": json_contacts})

#post method
@app.route("/create_contact",methods=["POST"])
def create_contact():
    #getting data that was submitted
    first_name = request.json.get("firstName")
    last_name = request.json.get("lastName")
    email = request.json.get("email")

    if not first_name or not last_name or not email:
        return (
        jsonify({"message": "You must include a first name, last name, and email."}),
        400,
        )
        #gets inserted data and take it to where it adds to to database
    new_contact = Contact (first_name=first_name, last_name=last_name, email=email)

    try:
        db.session.add(new_contact)     #ready to write to database
        db.session.commit()             #writes input into database permanently
    except Exception as e:              #try catches any errors and this tells user
        return jsonify({"message": str(e)}), 400    
    
    return jsonify({"message": "User created!"}), 201

#update method
@app.route("/update_contact/<int:user_id>", methods =["PATCH"])     #gets id of user we want to update
def update_contact(user_id):
    contact = Contact.query.get(user_id)    #looks for user

    if not contact:
        return jsonify({"message": "User not found"}), 404
        
    data = request.json
     #modifies the first name,lastname, or email of the json data that was first given from user
    contact.last_name = data.get("lastName", contact.last_name)
    contact.first_name = data.get("firstName", contact.first_name) 
    contact.email = data.get("email", contact.email)

    db.session.commit()         #makes change perm

    return jsonify({"message": "User updated."}), 200

#delete contact
@app.route("/delete_contact/<int:user_id>", methods=["DELETE"])
def delete_contact(user_id):
        contact = Contact.query.get(user_id)
        if not contact:
            return jsonify({"message": "User not found"}), 404
        
        db.session.delete(contact)
        db.session.commit()

        return jsonify({"message": "User deleted!"}), 200




if __name__ =="__main__":       #stops this code from being ran if we import file as opposed to run file directly then it runs
    with app.app_context():     #If there isnt a database, it creates it
        db.create_all()
    
    app.run(debug=True)