CREATE DATABASE IF NOT EXISTS `gestion`;

USE `gestion`;

DROP TABLE IF EXISTS alumno_asignatura;
DROP TABLE IF EXISTS profesor_asignatura;
DROP TABLE IF EXISTS alumno;
DROP TABLE IF EXISTS profesor;
DROP TABLE IF EXISTS asignatura;

CREATE TABLE alumno (
	id INT AUTO_INCREMENT PRIMARY KEY, 
	nombre VARCHAR(25) NOT NULL , 
	apellido VARCHAR(50) NOT NULL ) ;
	
CREATE TABLE profesor (
	id INT AUTO_INCREMENT PRIMARY KEY, 
	nombre VARCHAR(25) NOT NULL , 
	apellido VARCHAR(50) NOT NULL );


-- para los logins 
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL, 
  `enabled` BOOL,
  tipo ENUM('PROFESOR', 'ALUMNO', 'ADMIN'),  
  alumno INT REFERENCES alumno(id),
  profesor INT REFERENCES profesor(id)
);


CREATE TABLE asignatura (
	id INT AUTO_INCREMENT PRIMARY KEY, 
	nombre VARCHAR(60) NOT NULL ,
	curso SMALLINT,
	ciclo VARCHAR(50));
	
CREATE TABLE alumno_asignatura (
	alumno	INT NOT NULL,
	asignatura	INT NOT NULL,
	PRIMARY KEY (alumno, asignatura), 
	FOREIGN KEY (alumno) REFERENCES alumno(id) ,
	FOREIGN KEY (asignatura) REFERENCES asignatura(id) 
);

CREATE TABLE profesor_asignatura (
	profesor	INT NOT NULL,
	asignatura	INT NOT NULL,
	PRIMARY KEY (profesor, asignatura),
	FOREIGN KEY (profesor) REFERENCES profesor(id),
	FOREIGN KEY (asignatura) REFERENCES asignatura(id) 
);

-- para que los acentos salgan bien
SET NAMES utf8mb4;

INSERT INTO `alumno` (`nombre`, `apellido`) VALUES ('Miguel', 'Garcia');
INSERT INTO `alumno` (`nombre`, `apellido`) VALUES ('Juan', 'Sin Miedo');
INSERT INTO `alumno` (`nombre`, `apellido`) VALUES ('Pepe', 'Perez');
INSERT INTO `alumno` (`nombre`, `apellido`) VALUES ('Manuel', 'Martínez');


INSERT INTO `asignatura` (`id`, `nombre`, `curso`, `ciclo`) VALUES
(1,	'Acceso a Datos',	2,	'DAM'),
(2,	'PSP',	2,	'DAM'),
(3,	'Servicios en Red',	2,	'SMR');

INSERT INTO `alumno_asignatura` (`alumno`, `asignatura`) VALUES 
('1', '1'),
('1', '2'),
('2', '3'),
('3', '1'),
('3', '2'),
('3', '3');

INSERT INTO `users` (`username`, `password`, `enabled`, `tipo`)
	VALUES ('pepe', 'Secreto_123', 1, 'PROFESOR');
