CREATE DATABASE `camisetas`;

USE `camisetas`;

CREATE TABLE `Camisetas` (
  `ID` int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `Talla` enum('xxs','xs','s','m','l','xl','xxl') CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Sexo` enum('Chico', 'Chica') NOT NULL,
  `Color` varchar(50) NOT NULL,
  `Marca` varchar(50) NOT NULL,
  `Stock` int NOT NULL,
  `Categoria` enum('Chica','Chico','unisex','niño','niña') NOT NULL,
  `Precio` DECIMAL NOT NULL,
  `ACTIVO`BOOLEAN
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE `User` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `UserName` varchar(50) NOT NULL,
  `PassWord` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `Telefono` varchar(12) NOT NULL,
  `Direccion` varchar(50) NOT NULL,
  `ACTIVO`BOOLEAN,
  `Categoria` enum('Cliente','Operario') NOT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE `Pedidos` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Fecha` date NOT NULL,
  `Productos` varchar(50) NOT NULL,
  `Estados` enum('Pagado','Procesado','Carrito','Enviado','Recibido') NOT NULL,
  `Cliente` int NOT NULL,
  `Total` decimal(10,2) unsigned DEFAULT 0.00,
  PRIMARY KEY (`ID`),
  KEY `FK_Cliente` (`Cliente`),
  CONSTRAINT `FK_Cliente` FOREIGN KEY (`Cliente`) REFERENCES `User` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;



CREATE TABLE `LineaDePedido` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Pedido` int NOT NULL,
  `Producto` int NOT NULL,
  `Precio Venta` varchar(50) NOT NULL,
  KEY (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_1` FOREIGN KEY (`Pedido`) REFERENCES `Pedidos` (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_2` FOREIGN KEY (`Producto`) REFERENCES `Camisetas` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


INSERT INTO `User` (`ID`, `UserName`, `PassWord`, `email`, `Telefono`, `Direccion`, `ACTIVO`, `Categoria`)
VALUES ('0', 'Dani', 'aa', 'aa@gmail.com', '12345678', 'asc', '1', 'Operario');