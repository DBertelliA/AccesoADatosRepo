package com.accesodatos.Tema1.EjercicioMostrarDirectoriosYcosas;

import java.io.File;

public class TreeComandoLinux {
    public static void main(String[] args) {
            formateadorDeFicheros(new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1"), 2);
    }


    public static void formateadorDeFicheros(File ficheroPasado, int cantidadEspacios){
        if(ficheroPasado.isDirectory()){
            System.out.println(ficheroPasado.getName());

            File[] listaCosas = ficheroPasado.listFiles();

            for(File archvios : listaCosas){

                if(archvios.isDirectory()){

                    espaciador(cantidadEspacios);
                    formateadorDeFicheros(archvios, cantidadEspacios+2);

                }else if (archvios.isFile()){

                    espaciador(cantidadEspacios);
                    System.out.println(archvios.getName());
                }
            }
        }else{

            espaciador(cantidadEspacios);
            System.out.println(ficheroPasado.getName());
        }
    }
    public static void espaciador(int espacios){
        for(int i = 0;i < espacios; i++ ){
            System.out.print(" ");
        }
    }


}
