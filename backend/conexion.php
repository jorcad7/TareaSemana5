<?php
 
class Conexion {
 
    private $servidor;
    private $usuario;
    private $password;
    private $baseDatos;

    public function __construct() {
        $this->servidor = getenv("DB_HOST") ?: "localhost";
        $this->usuario = getenv("DB_USER") ?: "root";
        $this->password = getenv("DB_PASSWORD") ?: "root";
        $this->baseDatos = getenv("DB_NAME") ?: "empresa";
    }
    
    public function conectar() {
        $conexion = new mysqli(
            $this->servidor,
            $this->usuario,
            $this->password,
            $this->baseDatos
        );
        if ($conexion->connect_error) {
            die("Error de conexión");
        }
        $conexion->set_charset("utf8mb4");
 
        return $conexion;
    }
}