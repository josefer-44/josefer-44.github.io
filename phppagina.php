<?php
$conexion = new mysqli("localhost", "root", "", "contacto_web");

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

$nombre = $_POST['nombre'];
$telefono = $_POST['telefono'];
$correo = $_POST['correo'];
$tema = $_POST['tema'];
$mensaje = $_POST['mensaje'];

$sql = "INSERT INTO mensajes (nombre, telefono, correo, tema, mensaje)
VALUES ('$nombre', '$telefono', '$correo', '$tema', '$mensaje')";

if ($conexion->query($sql) === TRUE) {
    echo "Mensaje enviado correctamente";
} else {
    echo "Error: " . $conexion->error;
}

$conexion->close();
?>