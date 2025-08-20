from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# Configuración de la base de datos (SQLite)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///creditos.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Modelo de la tabla créditos
class Credito(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    cliente = db.Column(db.String(100), nullable=False)
    monto = db.Column(db.Float, nullable=False)
    tasa_interes = db.Column(db.Float, nullable=False)
    plazo = db.Column(db.Integer, nullable=False)
    fecha_otorgamiento = db.Column(db.String(10), nullable=False)


# Ruta principal (solo para probar que funciona)
@app.route('/')
def home():
    return render_template("index.html")


# Ruta para listar todos los créditos (JSON)
@app.route('/creditos', methods=['GET'])
def get_creditos():
    creditos = Credito.query.all()
    result = []
    for c in creditos:
        result.append({
            'id': c.id,
            'cliente': c.cliente,
            'monto': c.monto,
            'tasa_interes': c.tasa_interes,
            'plazo': c.plazo,
            'fecha_otorgamiento': c.fecha_otorgamiento
        })
    return jsonify(result)


# Ruta para registrar un crédito (POST)
@app.route('/creditos', methods=['POST'])
def add_credito():
    data = request.get_json()
    nuevo = Credito(
        cliente=data['cliente'],
        monto=data['monto'],
        tasa_interes=data['tasa_interes'],
        plazo=data['plazo'],
        fecha_otorgamiento=data['fecha_otorgamiento']
    )
    db.session.add(nuevo)
    db.session.commit()
    return jsonify({'message': 'Crédito registrado correctamente'}), 201

# Actualizar un crédito existente
@app.route('/creditos/<int:id>', methods=['PUT'])
def update_credito(id):
    data = request.get_json()
    credito = Credito.query.get(id)
    if not credito:
        return jsonify({'message': 'Crédito no encontrado'}), 404

    credito.cliente = data['cliente']
    credito.monto = data['monto']
    credito.tasa_interes = data['tasa_interes']
    credito.plazo = data['plazo']
    credito.fecha_otorgamiento = data['fecha_otorgamiento']
    db.session.commit()
    return jsonify({'message': 'Crédito actualizado'}), 200


# Eliminar un crédito
@app.route('/creditos/<int:id>', methods=['DELETE'])
def delete_credito(id):
    credito = Credito.query.get(id)
    if not credito:
        return jsonify({'message': 'Crédito no encontrado'}), 404

    db.session.delete(credito)
    db.session.commit()
    return jsonify({'message': 'Crédito eliminado'}), 200


if __name__ == '__main__':
    with app.app_context():
        db.create_all()   # crea la base de datos y la tabla (si no existen)
    app.run(debug=True)
