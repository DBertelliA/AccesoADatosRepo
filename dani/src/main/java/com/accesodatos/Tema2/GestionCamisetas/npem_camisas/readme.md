# Gestionde una tienda de camisetas

* Usaremos tanto Docker, extensiones de conexiones para base de datos con MySql
* Usaremos como backend, node junto con express, express-session, mysql2, pug, boddy-parser y dotenv
* Recordar poned las cosas en el gitignore para que no suba 18 MB de arhivos al repositorio

## Tablas

La informacion que necesito es: 

1. Camisetas
    1. ID
    2. Talla (xxs,xs,s,m,l,xl,xxl)
    3. Color
    4. Marca
    5. Stock
    6. Categoria (Chica, Chico, unisex, niño, niña)
2. Usuarios
    1. ID
    2. UserName
    3. PassWord (Hashed)
    4. email
    5. Telefono
    6. Dirección
    7. Activos
3. Pedidos
    1. ID
    2. Fecha
    3. Productos
    4. Estados ('Pagado', 'Procesado', 'Carrito', 'Enviado', 'Recibido')
    5. Cliente
4. Linea de pedido
    1. ID
    2. Pedido
    3. Producto
    4. Precio venta



* Tablas Camisetas, LineaDePedidos, Pedidos, Usuarios
```SQL
CREATE TABLE `Camisetas` (
  `ID` int NOT NULL AUTO_INCREMENT PRIMARY KEY FIRST,
  `Talla` enum('xxs','xs','s','m','l','xl','xxl') CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Color` varchar(50) NOT NULL,
  `Marca` varchar(50) NOT NULL,
  `Stock` int NOT NULL,
  `Categoria` enum('Chica','Chico','unisex','niño','niña') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

```

```SQL
CREATE TABLE `LineaDePedido` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Pedido` int NOT NULL,
  `Producto` int NOT NULL,
  `Precio Venta` varchar(50) NOT NULL,
  KEY (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_1` FOREIGN KEY (`Pedido`) REFERENCES `Pedidos` (`ID`),
  CONSTRAINT `LineaDePedido_ibfk_2` FOREIGN KEY (`Producto`) REFERENCES `Camisetas` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

```

```SQL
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

```

```SQL
CREATE TABLE `User` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `UserName` varchar(50) NOT NULL,
  `PassWord` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `Telefono` varchar(12) NOT NULL,
  `Direccion` varchar(50) NOT NULL,
  `ACTIVO`BOOLEAN,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

```
> Tened cuidado, hay una ley que nos obliga a tener un usuario en la base de datos durante 5 años, obligandonos a tener un atributo de activo o no
> 
> Hay que utilizar Bcrypt


## Diseño de endpoints

Ruta | verbo HTTP | Observaciones
------- | ------- | -------
/ | GET | Muestro el inicio de la tienda
/auth/login | GET | Muestro el formulario de login
/auth/login | POST | Recibe datos y crea sesion
/auth/signin | GET | Muestra el formulario para crear usuario
/auth/signin | POST | Recibe los datos del usuario y lo crea
/auth/logout | GET | Cierra la sesion
/auth/logout | POST | Cierra la sesion (Hacen lo mismo)
/camiseta | GET | Muestra todas las camisetas
/camiseta/{id} | GET | Muestra la camiseta con ese ID
/camiseta/del/{id} | GET |  Muestra el formulario para borrar la camiseta con ese ID
/camiseta/del/{id} | POST | Borra la camiseta con ese ID
/carrito | GET | Muiestra los objetos que quieres comprar
