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
    7. Activo
2. Usuarios
    1. ID
    2. UserName
    3. PassWord (Hashed)
    4. email
    5. Telefono
    6. Dirección
    7. Activos
    8. Tipo de usuario (Cliente, Operario)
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
  `ACTIVO`BOOLEAN
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

```

```SQL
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
  `Categoria` enum('Cliente','Operario') NOT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

```
> Tened cuidado, hay una ley que nos obliga a tener un usuario en la base de datos durante 5 años, obligandonos a tener un atributo de activo o no
> 
> Hay que utilizar Bcrypt


## Diseño de endpoints

Rutas y perfiles:

Ruta | verbo HTTP | Observaciones | Perfil
------- | ------- | ------- | ------- |
/ | GET | Muestro el inicio de la tienda  |   Cualquiera
/auth/login | GET | Muestro el formulario de login  | Cualquiera
/auth/login | POST | Recibe datos y crea sesion | Cualquiera
/auth/signin | GET | Muestra el formulario para crear usuario | Cualquiera
/auth/signin | POST | Recibe los datos del usuario y lo crea  | Cualquiera
/auth/logout | GET | Cierra la sesion | Cualquiera
/auth/logout | POST | Cierra la sesion (Hacen lo mismo) | Cualquiera
 . | ///CRUD CAMISETAS/// | .   | .
/camiseta/list | GET | Muestra todas las camisetas para el cliente | CLIENTE
/admin/camiseta/list | GET | Muestra todas las camisetas | OPERARIO
/admin/camiseta/list/{id} | GET | Muestra la camiseta con ese ID | OPERARIO
/admin/camiseta/del/{id} | GET |  Muestra el formulario para borrar la camiseta con ese ID  | OPERARIO
/admin/camiseta/del/{id} | POST | Borra la camiseta con ese ID (Si no podemos eliminar, entonces, desactivamos el producto) | OPERARIO
/admin/camiseta/add | GET |  Muestra el formulario para añadir la camiseta  | OPERARIO
/admin/camiseta/add | POST | Añade la camiseta con la informacion del formulario  | OPERARIO
/admin/camiseta/update/{id} | GET | Muestra un formulario para modificar una camiseta | OPERARIO
/admin/camiseta/update/{id} | POST | Actualiza la camiseta seleccionada con los datos obtenidos del formulario  | OPERARIO
 . | ///CARRITO/// | .    | .
/carrito | GET | Muestra los objetos que quieres comprar | CLIENTE
~~/carrito/add~~ | ~~POST~~ | ~~Añades una camiseta al carrito~~  | CLIENTE
/carrito/camiseta | GET | Listado de tus objetos en carrito | CLIENTE  
/carrito/add/camiseta/{id} | GET | Formualrio para añadir a mi carrito la camiseta con ese id y la cantidad (Se hace este u el anterior)  | CLIENTE
/carrito/add/camiseta/{id} | POST | Añade a mi carrito la camiseta con ese id y su cantidad | CLIENTE
/carrito/del/camiseta/{id} | GET | Formualrio eliminar de mi carrito una camiseta | CLIENTE
/carrito/del/camiseta/{id} | POST | Accion de eliminacion de una camiseta del carro |   CLIENTE
 . | ///Pagar/// | .  |   .
/carro/procesar | GET | Formulario en donde se deberian insertar los datos  | CLIENTE
/carro/procesar | POST | ENvio de la informacion de pago y compra del producto  | CLIENTE
 . | ///PEDIDOS/// | .  |   .
/admin/pedidos | GET | Muestra ***TODOS*** los pedidos | OPERARIO
/admin/pedidos/estado/\[estado\] | GET | Muestra los pedidos con ciertos estados | OPERARIO
/admin/pedidos/{id} | GET | Muestra un pedido para cambiarle el estado | OPERARIO
/admin/pedidos/{id} | POST | Cambia un estado de un pedido | OPERARIO
/pedido | GET | Muestra todos mis pedidos | CLIENTE
/pedido/{id} | GET | Muestra el pedido con ese id | CLIENTE
