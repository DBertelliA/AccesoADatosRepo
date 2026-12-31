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
  `Cantidad` INT NOT NULL,
  KEY (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_1` FOREIGN KEY (`Pedido`) REFERENCES `Pedidos` (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_2` FOREIGN KEY (`Producto`) REFERENCES `Camisetas` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


INSERT INTO `User` (`ID`, `UserName`, `PassWord`, `email`, `Telefono`, `Direccion`, `ACTIVO`, `Categoria`) VALUES
(1,	'test',	'$2b$10$Zg7nk0bMTvej2nAHFKQNX.6ZI6KLvo9zJwRB3A7VGt.gr6yf8bh76',	'correo',	'111-222-333',	'si',	1,	'Operario'),
(2,	'cliente',	'$2b$10$kVn0SD3vTbukCfuCH4.tL./EZTNKeMuGIulZf6ARrVBhuJ8rwsy7S',	'aa',	'222-333-444',	'no',	1,	'Cliente');

INSERT INTO `Camisetas` (`ID`, `Talla`, `Sexo`, `Color`, `Marca`, `Stock`, `Categoria`, `Precio`, `ACTIVO`) VALUES
(1,	'xxs',	'Chico',	'#f00000',	'Puma',	22,	'Chico',	112,	1),
(2,	'xs',	'Chica',	'#8AFFF3',	'Nike',	2,	'Chico',	12,	1),
(3,	'xxs',	'Chica',	'#ff4d4d',	'si',	12,	'Chico',	3,	1);