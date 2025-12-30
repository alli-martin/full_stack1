#building API first

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS #sends a request to this backend from a different URL

app = Flask(__name__)
CORS(app) #disables error and allows us to send cross origin requests

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mydatabase.db"    #specifies the location of the local SQL light database 
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False    #tracks all the modifications that we make in the database ,we set it to disable

db = SQLAlchemy(app)    #can modifiy sql database using python code
