#definig database models

from config import db # gives us the instance that allows us to import sqlalchemy

class Contact(db.Model): # database model represented as a now python code
    id = db.Column(db.Integer, primary_key=True) #this is the key we are gonna use to index this and it has to be unique
    
    #Things we want to store for the contact
    first_name = db.Column(db.String(80), unique=False, nullable=False) #Makes it where you cant pass a no value
    last_name = db.Column(db.String(80), unique=False, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)

    def to_json(self):  #passing json back and forth so the api will return json, then we send json to the api for creating our different objects
        return{
            "id": self.id,
            "firstName": self.first_name,
            "lastName" : self.last_name,
            "email": self.email,
        }