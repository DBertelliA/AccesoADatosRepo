package com.accesodatos.Tema1.EjercicioParaBorrarArchivo;

import java.io.File;

public class BorradorArchivo {
    public static void main(String[] args) {
        if(args.length <= 1){
            System.out.println("faltan argumentos: BorradorArchivo <directorio> <archivo a eliminar>");
            System.out.println("Longitud recibida " + args.length);
        }else {
            formateadorDeFicheros(new File(args[0]), args[1]);
        }
        //Ejemplo :BorradorArchivo "com/accesodatos/Tema1", "petateame.txt"

    }


    public static void formateadorDeFicheros(File ficheroPasado, String archivoEl){
        if(ficheroPasado.isDirectory()){

            System.out.println(ficheroPasado.getName());
            File[] listaCosas = ficheroPasado.listFiles();

            for(File archvios : listaCosas){

                if(archvios.isDirectory()){
                    formateadorDeFicheros(archvios,archivoEl);

                }else if (archvios.isFile()){
                    if(archivoEl.equalsIgnoreCase(archvios.getName())){
                        System.out.println("Te pille!! --> " + archivoEl);
                        archvios.delete();
                        System.out.println("Elinao");
                    }else{
                        System.out.println(archvios.getName());
                    }
                }
            }
        }else{
            if(archivoEl.equalsIgnoreCase(ficheroPasado.getName())){
                System.out.println("Te pille!! --> " + archivoEl);
                ficheroPasado.delete();
                System.out.println("Elinao");
            }else{
                System.out.println(ficheroPasado.getName());
            }
        }
    }


}