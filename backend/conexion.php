<?php
 
class Conexion {
 
    private $servidor;
    private $usuario;
    private $password;
    private $baseDatos;

    public function __construct() {
        $this->servidor = getenv("DB_HOST") ?: "localhost";
        $this->usuario = getenv("DB_USER");
        $this->password = getenv("DB_PASSWORD");
        $this->baseDatos = getenv("DB_NAME") ?: "empresa";

        if ($this->usuario === false || $this->usuario === "" || $this->password === false) {
            throw new RuntimeException("Define DB_USER and DB_PASSWORD in the environment.");
        }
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