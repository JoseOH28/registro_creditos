# Registro de Créditos - Examen Práctico

Este proyecto es una aplicación web desarrollada en **Python (Flask)** con **SQLite** como base de datos.  
Permite registrar, listar, editar y eliminar créditos, así como visualizar el **total de créditos otorgados** en una gráfica.

## Tecnologías utilizadas

- **Backend**: Python 3, Flask, SQLAlchemy
- **Frontend**: HTML, CSS, JavaScript, Bootstrap 5, Chart.js
- **Base de datos**: SQLite

## Estructura del proyecto

registro_creditos/

- app.py # Backend con Flask
- README.md # Instrucciones
- templates/
  - index.html # Frontend principal
- static/
  - css/
    - styles.css # Estilos personalizados
  - js/
    - scripts.js # Lógica de frontend

## Instalación y ejecución

1. Deben clonar este repositorio:

- git clone https://github.com/JoséOH28/registro_creditos.git
- cd registro_creditos

2. Crea un entorno virtual e instálalo:

- python -m venv env
- source env/Scripts/activate - En Git Bash ó

- .\env\Scripts\activate - En PowerShell

## Instala las dependencias:

- pip install flask flask_sqlalchemy

## Ejecuta la aplicación:

- python app.py

## Funcionalidades

- Registrar créditos mediante un formulario

- Listar todos los créditos en una tabla

- Editar créditos con un modal (ventana emergente)

- Eliminar créditos desde la tabla

- Visualizar el total de créditos otorgados en una gráfica con Chart.js

## Validaciones:

- Nombre solo permite letras, espacios y tildes (ej. José, Núñez)

- Monto y tasa aceptan valores de 2 decimales

- Plazo debe ser entero

- Fecha validada en formato YYYY-MM-DD

## Notas

- El formato de la fecha al ingresarse depende del navegador/sistema (ej: DD/MM/YYYY),
  pero siempre se guarda y muestra en la tabla como YYYY-MM-DD.

- Comente la moyoria del codigo para un entendimiento mas fácil.
