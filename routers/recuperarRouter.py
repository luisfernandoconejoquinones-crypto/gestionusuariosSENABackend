
from flask import request, jsonify
from app import api
from controllers.recuperarController import RecuperarController


@api.route('/api/auth/recuperar', methods=['POST'])
def recuperarPassword():

    data = request.get_json() or {}

    resultado, status_code = RecuperarController.recuperarPassword(data)

    return jsonify(resultado), status_code


@api.route('/api/auth/restablecer', methods=['POST'])
def restablecerPassword():

    data = request.get_json() or {}

    resultado, status_code = RecuperarController.restablecerPassword(data)

    return jsonify(resultado), status_code
