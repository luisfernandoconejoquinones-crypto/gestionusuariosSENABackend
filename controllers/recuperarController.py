
import os
import smtplib
import ssl

from pathlib import Path
from email.message import EmailMessage
from dotenv import load_dotenv

from flask import current_app
from itsdangerous import URLSafeTimedSerializer, SignatureExpired, BadSignature

from database import db
from models.personaModel import Persona
from models.usuarioModel import Usuario


# Cargar variables del archivo .env
rutaEnv = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=rutaEnv)


class RecuperarController:

    @staticmethod
    def generarToken(correo):

        serializer = URLSafeTimedSerializer(
            current_app.config['JWT_SECRET_KEY']
        )

        return serializer.dumps(
            correo,
            salt='recuperar-password'
        )

    @staticmethod
    def enviarCorreoRecuperacion(correo, token):

        try:
            userCorreo = os.getenv('USERNAME_CORREO', '').strip()
            passwordCorreo = os.getenv('PASSWORD_CORREO', '').strip().replace(" ", "")

            if not userCorreo or not passwordCorreo:
                print("Credenciales de correo no configuradas")
                return False

            enlace = f"http://localhost:5173/restablecer?token={token}"

            email = EmailMessage()
            email["From"] = userCorreo
            email["To"] = correo
            email["Subject"] = "Recuperación de contraseña"

            email.set_content(f"""
Hola,

Hemos recibido una solicitud para recuperar tu contraseña.

Ingresa al siguiente enlace para crear una nueva contraseña:

{enlace}

Este enlace vence en 15 minutos.

Si no solicitaste este cambio, puedes ignorar este correo.
""")

            contexto = ssl.create_default_context()

            with smtplib.SMTP("smtp.gmail.com", 587, timeout=30) as servidor:

                servidor.ehlo()
                servidor.starttls(context=contexto)
                servidor.ehlo()

                servidor.login(userCorreo, passwordCorreo)

                servidor.send_message(email)

            print("Correo de recuperación enviado correctamente")
            return True

        except Exception as e:
            print(f"Error al enviar correo: {str(e)}")
            return False

    @staticmethod
    def recuperarPassword(data):

        correo = data.get('correo')

        if not correo:
            return {"error": "Debes ingresar tu correo"}, 400

        persona = Persona.query.filter_by(correo=correo).first()

        if persona:

            usuario = Usuario.query.filter_by(
                idPersona=persona.idPersona
            ).first()

            if usuario and usuario.estado == 'Activo':

                token = RecuperarController.generarToken(correo)

                correoEnviado = RecuperarController.enviarCorreoRecuperacion(
                    correo, token
                )

                if not correoEnviado:
                    print("No se pudo enviar el correo de recuperación")

        return {
            "mensaje": "Si el correo está registrado, recibirás un enlace de recuperación."
        }, 200

    @staticmethod
    def restablecerPassword(data):

        token = data.get('token')
        nuevaPassword = data.get('password')

        if not token or not nuevaPassword:
            return {
                "error": "Debes ingresar el token y la nueva contraseña"
            }, 400

        if len(nuevaPassword) < 6:
            return {
                "error": "La contraseña debe tener mínimo 6 caracteres"
            }, 400

        try:

            serializer = URLSafeTimedSerializer(
                current_app.config['JWT_SECRET_KEY']
            )

            correo = serializer.loads(
                token,
                salt='recuperar-password',
                max_age=900
            )

            persona = Persona.query.filter_by(correo=correo).first()

            if not persona:
                return {"error": "Usuario no encontrado"}, 404

            usuario = Usuario.query.filter_by(
                idPersona=persona.idPersona
            ).first()

            if not usuario:
                return {"error": "Usuario no encontrado"}, 404

            usuario.setPassword(nuevaPassword)

            db.session.commit()

            return {
                "mensaje": "Contraseña actualizada correctamente"
            }, 200

        except SignatureExpired:

            return {
                "error": "El enlace de recuperación ha vencido"
            }, 400

        except BadSignature:

            return {
                "error": "El enlace de recuperación no es válido"
            }, 400

        except Exception as e:

            db.session.rollback()

            print(f"Error al cambiar contraseña: {str(e)}")

            return {
                "error": "Error al actualizar la contraseña"
            }, 500
