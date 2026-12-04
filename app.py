
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from database import db
from flask_jwt_extended import JWTManager
from sqlalchemy.engine import URL
from pathlib import Path
import os

from models import personaModel, usuarioModel


# Ubicar y cargar el archivo .env
rutaEnv = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=rutaEnv)


api = Flask(__name__)

api.config['UPLOAD_FOLDER'] = './static/fotos/'


# Configuración CORS
CORS(
    api,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "http://localhost:3000",
            ],
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
        }
    },
)


# Variables de conexión PostgreSQL
DB_USER = os.getenv("DB_USER")
DB_NAME = os.getenv("DB_NAME")
DB_PORT = os.getenv("DB_PORT")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")


# Construir conexión de PostgreSQL
# URL.create permite manejar correctamente contraseñas con caracteres especiales
conexionBD = URL.create(
    drivername="postgresql+psycopg2",
    username=DB_USER,
    password=DB_PASSWORD,
    host=DB_HOST,
    port=int(DB_PORT),
    database=DB_NAME
)

api.config['SQLALCHEMY_DATABASE_URI'] = conexionBD

api.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False


# Evitar reutilizar conexiones cerradas
api.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
    'pool_pre_ping': True,
    'pool_recycle': 300
}


# Inicializar SQLAlchemy
db.init_app(api)


# Inicializar JWT
api.config['JWT_SECRET_KEY'] = os.getenv(
    'JWT_SECRET_KEY',
    'clave-secreta-jwt-extended-key'
)

jwt = JWTManager(api)


# Importar rutas
from routers.usuarioRouter import *


if __name__ == '__main__':

    with api.app_context():
        db.create_all()

    api.run(port=5000, host="0.0.0.0", debug=True)
